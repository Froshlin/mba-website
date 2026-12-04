/*
  Simple line icons drawn as inline SVG.
  Every icon takes a `className` so you can size and colour it with Tailwind:
    <Icon name="phone" className="size-5 text-brand-red" />
*/

const paths = {
  flame: (
    <path d="M12 3c.5 3.5 4.5 5.5 4.5 10a4.5 4.5 0 0 1-9 0c0-2 1-3.5 2-4.5.2 1.6 1 2.5 2 3 0-3 .5-6 .5-8.5Z" />
  ),
  bolt: <path d="M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z" />,
  anchor: (
    <>
      <circle cx="12" cy="5.5" r="2" />
      <path d="M12 7.5V21M8 11h8M4.5 14a7.5 7.5 0 0 0 15 0" />
    </>
  ),
  factory: (
    <path d="M3 21V10l5 3V10l5 3V10l5 3V4h3v17H3Zm4-4h2m3 0h2m3 0h2" />
  ),
  crane: (
    <path d="M6 21V4l14 3M6 4 3 7h3m0-3 6 3m4 0v5m-1.5 0h3v2.5h-3V12ZM3 21h7" />
  ),
  building: (
    <path d="M4 21V5l8-2v18m0-12h8v12M3 21h18M7.5 8h1m-1 3.5h1m-1 3.5h1m7-3h1m-1 3h1" />
  ),
  hanger: (
    <path d="M10 6.5a2 2 0 1 1 3 1.7c-.6.4-1 1-1 1.8m0 0-8.4 5.6c-.9.6-.5 2 .6 2h15.6c1.1 0 1.5-1.4.6-2L12 10Z" />
  ),
  briefcase: (
    <path d="M3 8h18v12H3V8Zm5 0V5h8v3M3 13h18" />
  ),
  arrowRight: <path d="M5 12h14m-5-5 5 5-5 5" />,
  arrowUpRight: <path d="M7 17 17 7m-8 0h8v8" />,
  phone: (
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  ),
  mail: <path d="M3 6h18v12H3V6Zm0 0 9 7 9-7" />,
  mapPin: (
    <>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h10" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  truck: (
    <>
      <path d="M2.5 6h11v10h-11V6Zm11 4h4l3 3.5V16h-7v-6Z" />
      <circle cx="7" cy="17.5" r="1.8" />
      <circle cx="17" cy="17.5" r="1.8" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  shield: <path d="M12 3 4.5 6v5.5c0 4.5 3.2 8.2 7.5 9.5 4.3-1.3 7.5-5 7.5-9.5V6L12 3Zm-3.5 9 2.5 2.5 4.5-5" />,
  badge: (
    <>
      <circle cx="12" cy="9" r="5.5" />
      <path d="m9.5 9 1.8 1.8L14.8 7.5M8.5 13.5 7 21l5-2.5 5 2.5-1.5-7.5" />
    </>
  ),
  layers: <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" />,
  target: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="0.8" fill="currentColor" />
    </>
  ),
  users: (
    <path d="M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-6 9c0-3.3 2.7-6 6-6s6 2.7 6 6M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14.5c1.8.8 3 2.8 3 5.5" />
  ),
  box: <path d="m12 3 8.5 4.5v9L12 21l-8.5-4.5v-9L12 3Zm0 9 8.5-4.5M12 12 3.5 7.5M12 12v9" />,
  download: <path d="M12 4v11m-4.5-4.5L12 15l4.5-4.5M5 19.5h14" />,
  chevronDown: <path d="m6 9 6 6 6-6" />,
  chat: (
    <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19l-4 1Zm5-8h.01M12 12h.01M15 12h.01" />
  ),
};

export type IconName = keyof typeof paths;

/*
  `name` is a plain string so icon names can come straight from the JSON
  files in content/. If the name is misspelled, nothing is drawn (instead of
  the page crashing). Available names: the keys of `paths` above.
*/
export function Icon({
  name,
  className = "size-5",
}: {
  name: IconName | (string & {});
  className?: string;
}) {
  if (!(name in paths)) return null;

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name as IconName]}
    </svg>
  );
}
