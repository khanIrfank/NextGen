export default function Loader({ isLoading }) {
  if (!isLoading) return null;

  return (
    <div
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-[9990] flex items-center justify-center bg-[#06020e]/75 backdrop-blur-sm"
    >
      <div className="relative flex items-center justify-center w-20 h-20">
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#7e22ce]/30 via-[#00f2fe]/25 to-[#eaff00]/30 blur-xl animate-pulse" />
        <div className="w-16 h-16 rounded-full border-2 border-purple-500/25 border-t-[#00f2fe] border-r-[#00f2fe]/40 animate-spin shadow-[0_0_20px_rgba(0,242,254,0.35)]" />
        <div
          className="absolute w-10 h-10 rounded-full border-2 border-transparent border-b-[#eaff00] border-l-[#c026d3] animate-spin"
          style={{ animationDirection: "reverse", animationDuration: "0.9s" }}
        />
        <span className="absolute w-2.5 h-2.5 rounded-full bg-[#eaff00] shadow-[0_0_12px_#eaff00] animate-pulse" />
      </div>
      <span className="sr-only">Loading...</span>
    </div>
  );
}

