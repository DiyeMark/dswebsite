"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, NavArrowDown } from "iconoir-react";
import { cn } from "@/lib/utils";

/**
 * Custom dropdown (single choice). Looks like the site's fields, opens a soft
 * panel of options with a check on the chosen one. Works with the keyboard
 * (arrows, Home, End, Enter, Space, Escape, Tab) and screen readers
 * (button + listbox). The value is submitted through a hidden input; it
 * starts empty and shows the placeholder.
 */
export function Listbox({
  id,
  name,
  label,
  options,
  defaultValue,
  placeholder = "Choose one",
}: {
  id: string;
  name: string;
  label: string;
  options: readonly string[];
  defaultValue?: string;
  /** Shown until something is chosen; nothing is chosen for the visitor. */
  placeholder?: string;
}) {
  const [value, setValue] = useState(defaultValue ?? "");
  const [open, setOpen] = useState(false);
  const [focus, setFocus] = useState(0);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const listId = useId();
  const labelId = `${id}-label`;

  // close when clicking outside
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  useEffect(() => {
    if (open) list.current?.focus();
  }, [open]);

  const openList = () => {
    setFocus(Math.max(0, options.indexOf(value)));
    setOpen(true);
  };
  const choose = (i: number) => {
    setValue(options[i]);
    setOpen(false);
    button.current?.focus();
  };

  const onListKey = (e: React.KeyboardEvent) => {
    const last = options.length - 1;
    if (e.key === "ArrowDown") setFocus((f) => Math.min(last, f + 1));
    else if (e.key === "ArrowUp") setFocus((f) => Math.max(0, f - 1));
    else if (e.key === "Home") setFocus(0);
    else if (e.key === "End") setFocus(last);
    else if (e.key === "Enter" || e.key === " ") choose(focus);
    else if (e.key === "Escape") {
      setOpen(false);
      button.current?.focus();
    } else if (e.key === "Tab") setOpen(false);
    else return;
    e.preventDefault();
  };

  return (
    <div ref={root} className="relative">
      <span id={labelId} className="mb-1.5 block text-sm font-medium">
        {label}
      </span>
      <input type="hidden" name={name} value={value} />
      <button
        ref={button}
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={`${labelId} ${id}`}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            openList();
          }
        }}
        className={cn(
          "flex h-11 w-full items-center justify-between gap-3 rounded-md border border-input bg-white px-3.5 text-left text-[0.95rem] transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:outline-none",
          open && "border-ring",
        )}
      >
        <span className={cn("truncate", !value && "text-muted-foreground")}>{value || placeholder}</span>
        <NavArrowDown className={cn("size-4 shrink-0 text-muted-foreground transition-transform duration-300", open && "rotate-180")} aria-hidden />
      </button>

      <ul
        ref={list}
        id={listId}
        role="listbox"
        tabIndex={-1}
        aria-labelledby={labelId}
        aria-activedescendant={open ? `${id}-opt-${focus}` : undefined}
        onKeyDown={onListKey}
        className={cn(
          "absolute inset-x-0 top-full z-20 mt-2 origin-top rounded-md bg-white p-1.5 shadow-[0_18px_40px_-16px_rgb(14_26_43/0.35)] ring-1 ring-foreground/10 transition-[opacity,transform] duration-200 outline-none",
          open ? "scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0",
        )}
      >
        {options.map((o, i) => {
          const selected = o === value;
          return (
            <li
              key={o}
              id={`${id}-opt-${i}`}
              role="option"
              aria-selected={selected}
              onPointerEnter={() => setFocus(i)}
              onClick={() => choose(i)}
              className={cn(
                "flex cursor-pointer items-center justify-between gap-3 rounded-[4px] px-3 py-2.5 text-[0.95rem] transition-colors",
                i === focus && "bg-muted",
                selected && "font-semibold text-primary",
              )}
            >
              {o}
              {selected && <Check className="size-4 shrink-0 text-primary" strokeWidth={2.2} aria-hidden />}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
