/*
  Shows `text` with the words in `highlight` coloured (red by default).
  Lets the JSON files say which words to emphasise without any HTML:

    <HighlightText text="Petroleum products, trucked to you." highlight="trucked" />

  If `highlight` is empty or not found in the text, the text shows as normal.
*/
export default function HighlightText({
  text,
  highlight,
  className = "text-brand-red",
}: {
  text: string;
  highlight?: string;
  className?: string;
}) {
  const start = highlight ? text.indexOf(highlight) : -1;
  if (!highlight || start === -1) return <>{text}</>;

  return (
    <>
      {text.slice(0, start)}
      <span className={className}>{highlight}</span>
      {text.slice(start + highlight.length)}
    </>
  );
}
