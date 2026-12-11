/** Branded loader shown while a 3D scene downloads. Sits on top of the static poster. */
export function SceneLoader() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-10 grid place-items-center bg-navy-800/40 backdrop-blur-[2px]"
    >
      <div className="flex flex-col items-center gap-3">
        <div className="size-10 animate-spin rounded-full border-2 border-white/20 border-t-accent" />
        <span className="text-xs font-semibold tracking-[0.25em] text-white/80 uppercase">Loading</span>
      </div>
    </div>
  );
}
