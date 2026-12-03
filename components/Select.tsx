"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Icon } from "./icons";

/*
  A custom-styled dropdown that replaces the browser's default <select>.

  Usage inside a <form>:
    <Select name="service" label="What do you need?" options={["A", "B", "C"]} />

  The chosen value is stored in a hidden <input name="...">, so the form
  reads it exactly like a normal select (e.g. formData.get("service")).

  Keyboard support (same as a native select):
    ↑ ↓      move through options      Enter / Space   choose
    Home End jump to first / last      Escape          close
    Typing a letter jumps to the first option starting with it.
*/
export default function Select({
  name,
  label,
  options,
  defaultValue,
  onChange,
}: {
  name: string;
  label: string;
  options: string[];
  defaultValue?: string;
  onChange?: (value: string) => void;
}) {
  const [value, setValue] = useState(defaultValue ?? options[0]);
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(0); // option the keyboard is on

  const id = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  // Close when clicking anywhere outside the dropdown
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  // Keep the highlighted option scrolled into view
  useEffect(() => {
    if (!open) return;
    const item = listRef.current?.children[highlighted] as HTMLElement | undefined;
    item?.scrollIntoView({ block: "nearest" });
  }, [open, highlighted]);

  function openList() {
    setHighlighted(Math.max(0, options.indexOf(value)));
    setOpen(true);
  }

  function choose(option: string) {
    setValue(option);
    setOpen(false);
    onChange?.(option);
    buttonRef.current?.focus();
  }

  function handleKeyDown(e: KeyboardEvent) {
    const last = options.length - 1;

    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        openList();
      }
      return;
    }

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setHighlighted((i) => Math.min(last, i + 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setHighlighted((i) => Math.max(0, i - 1));
        break;
      case "Home":
        e.preventDefault();
        setHighlighted(0);
        break;
      case "End":
        e.preventDefault();
        setHighlighted(last);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        choose(options[highlighted]);
        break;
      case "Escape":
      case "Tab":
        setOpen(false);
        break;
      default: {
        // Jump to the first option starting with the typed letter
        const match = options.findIndex((o) => o.toLowerCase().startsWith(e.key.toLowerCase()));
        if (match >= 0) setHighlighted(match);
      }
    }
  }

  return (
    <div ref={wrapperRef} className="relative">
      <span id={`${id}-label`} className="text-sm font-medium text-navy-900">
        {label}
      </span>

      <input type="hidden" name={name} value={value} />

      <button
        ref={buttonRef}
        type="button"
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={handleKeyDown}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={`${id}-label ${id}-value`}
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-option-${highlighted}` : undefined}
        className={`mt-2 flex w-full items-center justify-between gap-3 rounded-sm border bg-white px-4 py-3 text-left text-navy-900 transition-colors focus:outline-none ${
          open ? "border-navy-900 ring-2 ring-navy-900/10" : "border-navy-100 hover:border-navy-900/40"
        }`}
      >
        <span id={`${id}-value`} className="truncate">
          {value}
        </span>
        <Icon
          name="chevronDown"
          className={`size-5 shrink-0 text-brand-red transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <ul
          ref={listRef}
          id={`${id}-list`}
          role="listbox"
          aria-labelledby={`${id}-label`}
          className="absolute inset-x-0 top-full z-30 mt-2 max-h-72 animate-dropdown overflow-y-auto rounded-sm border border-navy-100 bg-white py-1.5 shadow-[0_24px_50px_-20px_rgba(2,22,65,0.35)]"
        >
          {options.map((option, index) => {
            const selected = option === value;
            return (
              <li
                key={option}
                id={`${id}-option-${index}`}
                role="option"
                aria-selected={selected}
                onMouseEnter={() => setHighlighted(index)}
                onMouseDown={(e) => e.preventDefault()} // keep focus on the button
                onClick={() => choose(option)}
                className={`flex items-center justify-between gap-3 px-4 py-2.5 text-[0.95rem] transition-colors ${
                  index === highlighted ? "bg-navy-50 text-brand-red" : "text-navy-900"
                } ${selected ? "font-semibold" : ""}`}
              >
                {option}
                {selected && <Icon name="check" className="size-4 shrink-0 text-brand-red" />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
