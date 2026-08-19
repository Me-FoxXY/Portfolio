interface WordRevealProps {
  /** Words rendered with the staggered mask-reveal effect. */
  words: { text: string; className?: string }[];
  /** Per-word stagger step in seconds (default 0.1s). */
  step?: number;
}

/**
 * Renders a sequence of words each wrapped in the `.word-wrap`/`.word-inner`
 * overflow-mask so they slide up in sequence once the parent gains
 * `.is-in-focus`.
 */
export default function WordReveal({ words, step = 0.1 }: WordRevealProps) {
  return (
    <>
      {words.map((w, i) => (
        <span key={i}>
          <span className="word-wrap">
            <span
              className={"word-inner" + (w.className ? " " + w.className : "")}
              style={{ transitionDelay: `${i * step}s` }}
            >
              {w.text}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </>
  );
}
