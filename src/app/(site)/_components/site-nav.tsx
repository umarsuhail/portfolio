"use client";
import { Download, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";
import { cn } from "@/components/ui/utils";
import { resumeUrl } from "../_data";
import { ThemeSwitch } from "./theme-switch";

const links = [
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/#skills", label: "Skills" },
  { href: "/about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3">
      <nav
        aria-label="Main"
        className="surface mx-auto flex h-14 max-w-6xl items-center gap-2 rounded-2xl border px-3 shadow-lg shadow-black/10"
      >
        <Link href="/" className="flex items-center gap-2.5 rounded-lg pr-2" aria-label="Umar Suhail, home">
          <span className="grid size-8 place-items-center rounded-lg bg-gradient text-sm font-bold text-gradient-foreground glow-sm">U</span>
          <span className="hidden leading-tight sm:block">
            <span className="block text-sm font-semibold">Umar Suhail</span>
            <span className="block text-[11px] text-muted-foreground">Lead Frontend Engineer</span>
          </span>
        </Link>
        <ul className="ml-auto hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={l.href === path ? "page" : undefined}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
                  l.href === path && "bg-accent text-foreground"
                )}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-2 md:ml-2">
          <ThemeSwitch />
          <a href={resumeUrl} download className={cn(buttonVariants({ variant: "gradient", size: "sm", pill: true }), "hidden sm:inline-flex")}>
            <Download /> CV
          </a>
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className="grid size-9 place-items-center rounded-lg text-muted-foreground hover:bg-accent md:hidden"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </nav>
      <Sheet open={open} onOpenChange={setOpen} side="right" title="Menu">
        <ul className="grid gap-1">
          {[...links, { href: "/resume-builder", label: "Free resume builder" }].map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 text-base hover:bg-accent">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <a href={resumeUrl} download className={cn(buttonVariants({ variant: "glow", pill: true }), "mt-6 w-full")}>
          <Download /> Download CV
        </a>
      </Sheet>
    </header>
  );
}
