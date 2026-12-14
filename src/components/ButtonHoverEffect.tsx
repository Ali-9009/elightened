"use client";

import { useEffect } from "react";

export default function ButtonHoverEffect() {
  useEffect(() => {
    function updateDirection(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      if (!(event.target instanceof Element)) return;

      const button = event.target.closest(".btn-primary");

      if (!(button instanceof HTMLElement)) return;
      if (button.matches(":disabled, [aria-disabled='true']")) return;

      if (
        event.relatedTarget instanceof Node &&
        button.contains(event.relatedTarget)
      ) {
        return;
      }

      const rect = button.getBoundingClientRect();

      if (!rect.width || !rect.height) return;

      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      let slideX = "0%";
      let slideY = "0%";

      if (Math.abs(x) > Math.abs(y)) {
        slideX = x < 0 ? "-105%" : "105%";
      } else {
        slideY = y < 0 ? "-105%" : "105%";
      }

      button.style.setProperty("--slide-x", slideX);
      button.style.setProperty("--slide-y", slideY);
    }

    document.addEventListener("pointerover", updateDirection);
    document.addEventListener("pointerout", updateDirection);

    return () => {
      document.removeEventListener("pointerover", updateDirection);
      document.removeEventListener("pointerout", updateDirection);
    };
  }, []);

  return (
    <style jsx global>{`
      .btn-primary {
        --slide-x: -105%;
        --slide-y: 0%;

        position: relative;
        isolation: isolate;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        gap: 8px;
        height: 48px;
        padding: 0 28px;
        overflow: hidden;
        border: 1px solid transparent;
        border-radius: 9999px;
        font-family: var(--font-dm-sans);
        font-size: 14px;
        font-weight: 600;
        white-space: nowrap;
        color: #ffffff;

        background: linear-gradient(
          120deg,
          var(--color-primary-light),
          var(--color-primary) 50%,
          var(--color-primary-dark)
        );

        box-shadow: 0 4px 14px rgb(2 28 48 / 15%);

        transition:
          color 0.3s ease,
          border-color 0.4s ease,
          transform 0.4s cubic-bezier(0.22, 1, 0.36, 1),
          box-shadow 0.4s ease;
      }

      /* Gold Directional Hover */

      .btn-primary::before {
        content: "";
        position: absolute;
        inset: -1px;
        z-index: -1;
        pointer-events: none;

        background: linear-gradient(
          115deg,
          var(--color-secondary-dark) 0%,
          var(--color-secondary) 25%,
          var(--color-secondary-light) 50%,
          #edc65c 75%,
          var(--color-secondary) 100%
        );

        transform: translate3d(var(--slide-x), var(--slide-y), 0);

        transition: transform 0.5s cubic-bezier(0.65, 0, 0.35, 1);
      }

      /* Premium Surface Highlight */

      .btn-primary::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: -1;
        border-radius: inherit;
        pointer-events: none;

        background: linear-gradient(
          180deg,
          rgb(255 255 255 / 12%),
          transparent 60%,
          rgb(0 0 0 / 5%)
        );
      }

      /* Hover */

      @media (hover: hover) and (pointer: fine) {
        .btn-primary:not(:disabled):not([aria-disabled="true"]):hover {
          color: var(--color-primary-dark);
          border-color: var(--color-secondary);
          transform: translateY(-2px);

          box-shadow:
            0 4px 12px rgb(184 129 18 / 15%),
            0 8px 24px rgb(221 165 32 / 20%);
        }

        .btn-primary:not(:disabled):not([aria-disabled="true"]):hover::before {
          transform: translate3d(0, 0, 0);
        }
      }

      /* Active */

      .btn-primary:not(:disabled):not([aria-disabled="true"]):active {
        transform: translateY(0) scale(0.97);
      }

      /* Keyboard Focus */

      .btn-primary:focus-visible {
        outline: 2px solid var(--color-secondary-dark);
        outline-offset: 4px;
      }

      /* Disabled */

      .btn-primary:disabled,
      .btn-primary[aria-disabled="true"] {
        cursor: not-allowed;
        opacity: 0.5;
        box-shadow: none;
      }

      /* Responsive */

      @media (min-width: 640px) {
        .btn-primary {
          height: 52px;
          padding-inline: 36px;
        }
      }

      @media (min-width: 1024px) {
        .btn-primary {
          font-size: 16px;
        }
      }

      /* Reduced Motion */

      @media (prefers-reduced-motion: reduce) {
        .btn-primary,
        .btn-primary::before {
          transition: none;
        }

        .btn-primary:not(:disabled):hover,
        .btn-primary:not(:disabled):active {
          transform: none;
        }
      }
    `}</style>
  );
}
