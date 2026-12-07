import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
  light = false,
}) {
  const alignment =
    align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <div className={`flex flex-col ${alignment} max-w-3xl gap-4 mb-14`}>
      {eyebrow && (
        <Reveal>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs md:text-sm font-medium tracking-widest uppercase text-accent">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-glow" />
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal delay={0.1}>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
          {title}{" "}
          {highlight && <span className="text-gradient">{highlight}</span>}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.2}>
          <p className={`text-muted text-base md:text-lg ${light ? "text-ink/80" : ""}`}>
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
