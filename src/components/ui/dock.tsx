"use client";
/**
 * Dock — a macOS-style dock: icons grow as the pointer passes over them.
 *
 *   <Dock>
 *     <DockItem label="Home" active onClick={…}><Home /></DockItem>
 *     <DockSeparator />
 *     <DockItem label="Settings"><Settings /></DockItem>
 *   </Dock>
 */
import * as React from "react";
import { cn } from "./utils";

const variants = {
  glass: "material-glass surface border",
  solid: "surface border",
  gradient: "material-glass surface border border-gradient",
};

type Ctx = { base: number };
const DockContext = React.createContext<Ctx>({ base: 44 });

export type DockProps = Omit<React.ComponentProps<"div">, "children"> & {
  children: React.ReactNode;
  /** How big the item under the pointer gets, as a multiple. Default 1.6. */
  magnification?: number;
  /** How far the effect reaches, in px. Default 140. */
  distance?: number;
  /** Item size at rest, in px. Default 44. */
  size?: number;
  variant?: keyof typeof variants;
};

export function Dock({ children, magnification = 1.6, distance = 140, size = 44, variant = "glass", className, ...props }: DockProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const frame = React.useRef(0);

  const apply = (x: number | null) => {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const items = ref.current?.querySelectorAll<HTMLElement>("[data-dock-item]");
      items?.forEach((el) => {
        let s = 1;
        if (x !== null) {
          const r = el.getBoundingClientRect();
          const d = Math.abs(x - (r.left + r.width / 2));
          s = 1 + (magnification - 1) * Math.max(0, Math.cos(Math.min(1, d / distance) * (Math.PI / 2)));
        }
        el.style.width = el.style.height = `${size * s}px`;
      });
    });
  };

  return (
    <DockContext.Provider value={{ base: size }}>
      <div
        ref={ref}
        role="toolbar"
        data-slot="dock"
        onPointerMove={(e) => {
          if (e.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
          apply(e.clientX);
        }}
        onPointerLeave={() => apply(null)}
        onFocus={(e) => {
          const r = (e.target as HTMLElement).getBoundingClientRect();
          if (e.target instanceof HTMLElement && e.target.matches(":focus-visible")) apply(r.left + r.width / 2);
        }}
        onBlur={() => apply(null)}
        className={cn("mx-auto flex w-fit items-end gap-2 rounded-2xl px-2.5 pb-2 pt-2 shadow-2xl shadow-black/20", variants[variant], className)}
        {...props}
      >
        {children}
      </div>
    </DockContext.Provider>
  );
}

export type DockItemProps = React.ComponentProps<"button"> & {
  /** Shown above on hover, and used as the accessible name. */
  label: string;
  /** Draws the "open app" dot underneath. */
  active?: boolean;
};

export function DockItem({ label, active, className, children, ...props }: DockItemProps) {
  const { base } = React.useContext(DockContext);
  return (
    <button
      type="button"
      data-dock-item=""
      aria-label={label}
      className={cn(
        "group/dock relative flex shrink-0 cursor-pointer items-center justify-center rounded-[28%] surface-muted text-foreground transition-[width,height] duration-150 ease-out",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-[45%]",
        className
      )}
      style={{ width: base, height: base }}
      {...props}
    >
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-xs font-medium text-background opacity-0 shadow-md transition-opacity group-hover/dock:opacity-100 group-focus-visible/dock:opacity-100"
      >
        {label}
      </span>
      {active ? <span aria-hidden="true" className="absolute -bottom-1.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-foreground/70" /> : null}
    </button>
  );
}

export function DockSeparator({ className }: { className?: string }) {
  return <span role="separator" aria-orientation="vertical" className={cn("mx-0.5 h-9 w-px self-center bg-border", className)} />;
}
