/** Fixed decorative overlays: film grain + 12-column guide lines. */
export default function Overlays() {
  return (
    <>
      <div className="grain" aria-hidden="true" />
      <div className="grid-lines" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, i) => (
          <div className="grid-line" key={i} />
        ))}
      </div>
    </>
  );
}
