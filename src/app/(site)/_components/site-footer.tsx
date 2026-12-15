import Link from "next/link";
import { EMAIL, socials } from "../_data";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold">Umar Suhail</p>
          <p className="text-sm text-muted-foreground">Lead Frontend Engineer · Abu Dhabi, UAE</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <Link href="/about" className="hover:text-foreground">About</Link>
          <Link href="/resume-builder" className="hover:text-foreground">Resume builder</Link>
          <a href={`mailto:${EMAIL}`} className="hover:text-foreground">Email</a>
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="hover:text-foreground">
              {s.label}
            </a>
          ))}
        </nav>
      </div>
      <p className="pb-8 text-center text-xs text-muted-foreground">
        © 2026 Umar Suhail · Built with <span className="text-gradient font-medium">native-kit</span>
      </p>
    </footer>
  );
}
