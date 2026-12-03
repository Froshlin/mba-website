/*
  A strip of words that scrolls sideways forever.

  The list is rendered twice, side by side. The animation moves the row
  left by exactly half its width, which puts copy #2 where copy #1 started,
  so the loop has no visible jump. Hovering pauses it.
*/
export default function Marquee({ items }: { items: string[] }) {
  return (
    <div className="group relative overflow-hidden border-y border-white/10 bg-navy-900 py-5 text-white">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
            {items.map((item) => (
              <li
                key={item}
                className="flex items-center gap-8 pr-8 font-display text-lg font-semibold whitespace-nowrap sm:text-xl"
              >
                {item}
                <span className="size-2 rotate-45 bg-brand-red-light" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
