// Fixed ambient layer behind the whole page: a faint dot grid and two slow
// gradient blobs. Only transforms animate, and not at all for reduced motion.
export default function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="dot-grid absolute inset-0" />
      <div className="blob blob-cyan -left-[20vmax] -top-[25vmax] h-[70vmax] w-[70vmax] motion-safe:animate-blob-a" />
      <div className="blob blob-violet -bottom-[30vmax] -right-[20vmax] h-[75vmax] w-[75vmax] motion-safe:animate-blob-b" />
    </div>
  );
}
