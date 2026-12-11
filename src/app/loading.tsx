export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="bg-night on-dark grid min-h-[70dvh] place-items-center">
      <div className="flex flex-col items-center gap-4">
        <div className="size-12 animate-spin rounded-full border-2 border-white/20 border-t-accent" />
        <span className="text-xs font-semibold tracking-[0.25em] uppercase">Loading</span>
      </div>
    </div>
  );
}
