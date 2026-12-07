import { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";

export default function CountUp({ value, suffix = "", duration = 1.6, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { duration: duration * 1000, bounce: 0 });

  useEffect(() => {
    if (inView) motionValue.set(value);
  }, [inView, value, motionValue]);

  const nodeRef = useRef(null);

  useEffect(() => {
    return spring.on("change", (latest) => {
      if (nodeRef.current) {
        nodeRef.current.textContent = Math.floor(latest).toString() + suffix;
      }
    });
  }, [spring, suffix]);

  return (
    <motion.span ref={ref} className={className}>
      <span ref={nodeRef}>0{suffix}</span>
    </motion.span>
  );
}
