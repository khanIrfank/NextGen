import { motion } from "framer-motion";

export default function Button({
  children,
  variant = "primary",
  className = "",
  as: AsComp = "button",
  onClick,
  type = "button",
  ...rest
}) {
  const base =
    "relative inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm md:text-base transition-all duration-300 overflow-hidden group";

  const variants = {
    primary:
      "bg-gradient-to-r from-primary to-accent text-abyss shadow-[0_0_25px_rgba(0,224,198,0.35)] hover:shadow-[0_0_40px_rgba(0,224,198,0.6)]",
    outline:
      "border border-white/20 text-ink hover:border-accent/60 glass",
    ghost: "text-ink hover:text-accent",
  };

  const MotionComp = motion.create ? motion.create(AsComp) : motion(AsComp);
  const extraProps = AsComp === "button" ? { type, onClick } : { onClick };

  return (
    <MotionComp
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.96 }}
      className={`${base} ${variants[variant]} ${className}`}
      {...extraProps}
      {...rest}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {variant === "primary" && (
        <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12" />
      )}
    </MotionComp>
  );
}
