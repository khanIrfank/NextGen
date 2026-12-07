import { useEffect, useState, useRef } from "react";

// Generate Fibonacci Sphere points
const generateSpherePoints = (count, R) => {
  const points = [];
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2; // y from 1 to -1
    const radius = Math.sqrt(1 - y * y); // radius at y
    const theta = 3.883222077450933 * i; // golden angle
    const x = Math.cos(theta) * radius;
    const z = Math.sin(theta) * radius;
    points.push({ x: x * R, y: y * R, z: z * R });
  }
  return points;
};

// Precompute connections between close points on the sphere
const getConnections = (points, maxDist) => {
  const connections = [];
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const dx = points[i].x - points[j].x;
      const dy = points[i].y - points[j].y;
      const dz = points[i].z - points[j].z;
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (dist < maxDist) {
        connections.push([i, j]);
      }
    }
  }
  return connections;
};

const POINTS_COUNT = 90;
const SPHERE_RADIUS = 130;
const MAX_CONNECTION_DIST = SPHERE_RADIUS * 0.42;

const basePoints = generateSpherePoints(POINTS_COUNT, SPHERE_RADIUS);
const baseConnections = getConnections(basePoints, MAX_CONNECTION_DIST);

export default function RotatingGlobe() {
  const [angle, setAngle] = useState(0);
  const requestRef = useRef();
  const lastTimeRef = useRef();

  const animate = (time) => {
    if (lastTimeRef.current !== undefined) {
      // Speed of rotation
      setAngle((prevAngle) => (prevAngle + 0.006) % (2 * Math.PI));
    }
    lastTimeRef.current = time;
    requestRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, []);

  const cos = Math.cos(angle);
  const sin = Math.sin(angle);

  // Rotate points
  const rotatedPoints = basePoints.map((p) => {
    const rx = p.x * cos - p.z * sin;
    const ry = p.y;
    const rz = p.x * sin + p.z * cos;
    return { x: rx, y: ry, z: rz };
  });

  return (
    <div className="relative w-full aspect-square max-w-[360px] md:max-w-[420px] mx-auto flex items-center justify-center">
      {/* Background glow */}
      <div className="absolute w-[85%] h-[85%] rounded-full bg-gradient-to-tr from-primary/10 to-accent/10 blur-3xl opacity-60 animate-pulse-glow" />

      {/* SVG Globe */}
      <svg
        viewBox="0 0 340 340"
        className="w-full h-full relative z-10 select-none overflow-visible"
      >
        <defs>
          <linearGradient id="globe-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--color-primary-light)" />
            <stop offset="100%" stopColor="var(--color-accent)" />
          </linearGradient>
          <radialGradient id="sphere-shading" cx="50%" cy="50%" r="50%">
            <stop offset="70%" stopColor="#000000" stopOpacity="0" />
            <stop offset="100%" stopColor="var(--color-abyss)" stopOpacity="0.75" />
          </radialGradient>
        </defs>

        {/* Outer sphere grid outline */}
        <circle
          cx="170"
          cy="170"
          r={SPHERE_RADIUS + 8}
          fill="none"
          stroke="url(#globe-gradient)"
          strokeWidth="1.25"
          strokeDasharray="4 8"
          opacity="0.3"
          className="animate-spin-slow origin-center"
        />
        <circle
          cx="170"
          cy="170"
          r={SPHERE_RADIUS}
          fill="none"
          stroke="url(#globe-gradient)"
          strokeWidth="1.5"
          opacity="0.25"
        />

        {/* Horizontal parallel lines */}
        {[-0.7, -0.35, 0, 0.35, 0.7].map((yFrac, idx) => {
          const r = SPHERE_RADIUS * Math.sqrt(1 - yFrac * yFrac);
          return (
            <ellipse
              key={idx}
              cx="170"
              cy={170 + SPHERE_RADIUS * yFrac}
              rx={r}
              ry={r * 0.15}
              fill="none"
              stroke="url(#globe-gradient)"
              strokeWidth="0.75"
              opacity="0.12"
            />
          );
        })}

        {/* Connection Lines (Behind points, rz < 0) */}
        {baseConnections.map(([i, j], idx) => {
          const p1 = rotatedPoints[i];
          const p2 = rotatedPoints[j];
          // Only draw if both are in the back or transitioning
          if (p1.z < 0 || p2.z < 0) {
            const opacity = Math.max(0, 0.2 + (p1.z + p2.z) / (4 * SPHERE_RADIUS)); // fade out at the back
            if (opacity <= 0.02) return null;
            return (
              <line
                key={`line-back-${idx}`}
                x1={170 + p1.x}
                y1={170 + p1.y}
                x2={170 + p2.x}
                y2={170 + p2.y}
                stroke="var(--color-primary)"
                strokeWidth="0.5"
                opacity={opacity * 0.4}
              />
            );
          }
          return null;
        })}

        {/* Connection Lines (Front points, rz >= 0) */}
        {baseConnections.map(([i, j], idx) => {
          const p1 = rotatedPoints[i];
          const p2 = rotatedPoints[j];
          if (p1.z >= 0 && p2.z >= 0) {
            const opacity = 0.2 + (p1.z + p2.z) / (2 * SPHERE_RADIUS); // brighter in front
            return (
              <line
                key={`line-front-${idx}`}
                x1={170 + p1.x}
                y1={170 + p1.y}
                x2={170 + p2.x}
                y2={170 + p2.y}
                stroke="url(#globe-gradient)"
                strokeWidth="0.8"
                opacity={opacity * 0.75}
              />
            );
          }
          return null;
        })}

        {/* Shading layer for depth */}
        <circle cx="170" cy="170" r={SPHERE_RADIUS} fill="url(#sphere-shading)" />

        {/* Points (Nodes) */}
        {rotatedPoints.map((p, idx) => {
          // Compute projection size & opacity based on z-depth
          const isFront = p.z >= 0;
          const r = isFront ? 2.2 + (p.z / SPHERE_RADIUS) * 1.5 : 1.2;
          const opacity = isFront ? 0.35 + (p.z / SPHERE_RADIUS) * 0.65 : 0.15;
          const fill = isFront ? "url(#globe-gradient)" : "var(--color-muted)";

          return (
            <circle
              key={idx}
              cx={170 + p.x}
              cy={170 + p.y}
              r={r}
              fill={fill}
              opacity={opacity}
            />
          );
        })}

        {/* Floating Satellite Ring 1 (Dashed Outer Orbit) */}
        <g style={{ transform: "rotate(-15deg)", transformOrigin: "170px 170px" }}>
          <ellipse
            cx="170"
            cy="170"
            rx={SPHERE_RADIUS + 25}
            ry={(SPHERE_RADIUS + 25) * 0.22}
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="0.75"
            strokeDasharray="5 8"
            opacity="0.4"
            className="animate-spin-slow origin-center"
          />
          {/* Satellite Dot */}
          <circle cx={170 + (SPHERE_RADIUS + 25) * Math.cos(angle * 1.5)} cy={170 + (SPHERE_RADIUS + 25) * 0.22 * Math.sin(angle * 1.5)} r="3.5" fill="var(--color-accent)" className="animate-pulse" />
        </g>
      </svg>
    </div>
  );
}
