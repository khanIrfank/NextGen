export default function BackgroundFX({ variant = "default" }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden -z-10">
      <div className="absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-primary/30 blur-3xl animate-blob" />
      <div className="absolute top-1/3 -right-24 w-80 h-80 bg-accent/25 blur-3xl animate-blob [animation-delay:-4s]" />
      {variant === "dense" && (
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-primary-light/20 blur-3xl animate-blob [animation-delay:-8s]" />
      )}
    </div>
  );
}
