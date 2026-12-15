"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

interface SelectOption {
  value: string;
  label: string;
}

export default function CustomSelect({
  id,
  value,
  onChange,
  options = [],
  placeholder = "Select option",
  className = "",
  disabled = false,
  compact = false,
  triggerClassName = "",
  dropdownClassName = "",
  openUp = false,
}: {
  id?: string;
  value?: string;
  onChange?: (event: { target: { value: string } }) => void;
  options?: SelectOption[];
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  compact?: boolean;
  triggerClassName?: string;
  dropdownClassName?: string;
  openUp?: boolean;
}) {
  const generatedId = useId();
  const selectId = id || generatedId;

  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const selected = options.find((option) => option.value === value);

  useEffect(() => {
    const handleClick = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleClick);
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("pointerdown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  const handleSelect = (option: SelectOption) => {
    onChange?.({ target: { value: option.value } });
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div
      ref={wrapperRef}
      className={`relative min-w-0 ${open ? "z-50" : ""} ${className}`}
    >
      {/* Select Trigger */}
      <button
        ref={triggerRef}
        id={selectId}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${selectId}-options`}
        onClick={() => setOpen((previous) => !previous)}
        className={`flex w-full items-center justify-between border bg-white text-left font-sans font-semibold text-primary-dark outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-secondary/40 disabled:cursor-not-allowed disabled:opacity-50 ${
          compact
            ? "min-h-8 gap-2 rounded-lg px-3 py-1.5 text-xs"
            : "h-11 gap-3 rounded-xl px-3 text-sm sm:px-4"
        } ${
          open
            ? "border-secondary ring-1 ring-secondary/30"
            : "border-primary/30 hover:border-secondary"
        } ${triggerClassName}`}
      >
        <span className="truncate">{selected?.label || placeholder}</span>

        <ChevronDown
          size={compact ? 14 : 17}
          strokeWidth={1.8}
          aria-hidden="true"
          className={`shrink-0 transition-transform duration-300 ${
            open ? "rotate-180 text-secondary-dark" : "text-primary"
          }`}
        />
      </button>

      {/* Dropdown */}
      {open && (
        <div
          id={`${selectId}-options`}
          role="listbox"
          aria-label={placeholder}
          className={`absolute right-0 z-50 max-h-56 overflow-y-auto overscroll-contain rounded-xl border border-secondary/40 bg-white p-1.5 shadow-[0_10px_30px_rgba(2,28,48,0.16)] ${
            openUp ? "bottom-full mb-2" : "top-full mt-2"
          } ${compact ? "w-44" : "left-0"} ${dropdownClassName}`}
        >
          {options.map((option) => {
            const active = option.value === value;

            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => handleSelect(option)}
                className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left font-sans text-[13px] font-semibold transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-secondary/50 focus-visible:outline-none focus-visible:ring-inset ${
                  active
                    ? "bg-linear-to-r from-primary-dark via-primary to-primary-light text-white"
                    : "text-primary-dark hover:bg-secondary/10"
                }`}
              >
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
