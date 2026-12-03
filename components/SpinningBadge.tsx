import { Icon } from "./icons";

/*
  A round badge: text written around a circle that slowly rotates,
  with a red button in the middle that has pulsing rings around it.

  How the circular text works:
  - <path id="circle"> draws an invisible circle.
  - <textPath href="#circle"> lays the text along that circle.
  - The whole <svg> spins with the `animate-spin-slow` class (see globals.css).
*/
export default function SpinningBadge({
  href,
  text = "INTEGRATED SOLUTIONS • PRACTICAL DELIVERY • ",
  label = "Scroll down",
}: {
  href: string;
  text?: string;
  label?: string;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="group relative grid size-40 place-items-center rounded-full lg:size-44"
    >
      {/* Rotating text ring */}
      <svg viewBox="0 0 200 200" className="absolute inset-0 animate-spin-slow" aria-hidden="true">
        <defs>
          <path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <circle cx="100" cy="100" r="96" fill="none" stroke="rgba(255,255,255,0.15)" />
        {/* textLength = the circle's circumference (2 × π × 78 ≈ 490), so the
            text always wraps exactly once around, whatever its length. */}
        <text className="fill-white text-[13px] font-semibold">
          <textPath href="#badge-circle" textLength="488" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>

      {/* Centre button with two pulsing rings behind it */}
      <span className="relative grid size-16 place-items-center">
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-brand-red" />
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-brand-red [animation-delay:1.2s]" />
        <span className="relative grid size-16 place-items-center rounded-full bg-brand-red text-white transition-transform duration-300 group-hover:scale-110">
          <Icon name="arrowRight" className="size-6 rotate-90" />
        </span>
      </span>
    </a>
  );
}
