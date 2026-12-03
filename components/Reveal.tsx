"use client";

import { useEffect, useRef, type ReactNode } from "react";

/*
  Wrap any block with <Reveal> to make it fade up gently
  the first time it scrolls into view.

  `delay` is in milliseconds. Use it to stagger items in a list:
    {items.map((item, i) => <Reveal delay={i * 80}>...</Reveal>)}

  The styles for `.reveal` and `.is-visible` are in app/globals.css.
*/
export default function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("is-visible");
          observer.disconnect(); // only animate once
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
