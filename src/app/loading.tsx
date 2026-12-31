export default function Loading() {
  return (
    <div
      aria-live="polite"
      aria-label="Loading page"
      className="min-h-[60vh] flex items-center justify-center px-5"
    >
      <div className="flex flex-col items-center gap-4">
        <span className="w-9 h-9 rounded-full border-2 border-[#265965] border-t-[#5CD6E0] animate-spin" />
        <p className="text-xs uppercase tracking-[0.2em] text-[#9DC3C9]">
          Loading...
        </p>
      </div>
    </div>
  );
}
