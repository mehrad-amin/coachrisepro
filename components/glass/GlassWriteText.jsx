/**
 * Coach Rise — GlassWriteText
 *
 * Renders semantic headings (<h1>, <h2>, <h3>) with word-level measurement
 * spans (`data-glass-word="true"`) so the FogGlassSection canvas engine can
 * clear condensation along the exact live letterforms across every viewport.
 *
 * Remains 100% semantic, screen-reader accessible, and text-selectable.
 */
export default function GlassWriteText({
  as: Tag = "h2",
  text = "",
  lines = null,
  id,
  className = "",
  role = "heading",
}) {
  const renderWords = (lineStr, lineIdx) => {
    const words = lineStr.trim().split(/\s+/).filter(Boolean);
    return words.map((word, wordIdx) => (
      <span key={`${lineIdx}-${wordIdx}`}>
        <span data-glass-word="true" className="inline-block">
          {word}
        </span>
        {wordIdx < words.length - 1 ? " " : ""}
      </span>
    ));
  };

  return (
    <Tag
      id={id}
      data-glass-write={role}
      className={`cr-glass-written ${className}`.trim()}
    >
      {Array.isArray(lines) && lines.length > 0
        ? lines.map((line, idx) => (
            <span key={idx} className="md:block">
              {renderWords(line, idx)}
              {idx < lines.length - 1 ? " " : ""}
            </span>
          ))
        : renderWords(text, 0)}
    </Tag>
  );
}
