import type { Metadata } from "next";
import Link from "next/link";
import { GradientMesh, GridPattern } from "@/components/ui/backgrounds";
import { buttonVariants } from "@/components/ui/button";
import { GradientText } from "@/components/ui/gradient-text";
import { SiteShell } from "./(site)/_components/site-shell";
import "./(site)/site.css";

export const metadata: Metadata = {
  title: "404 – Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <SiteShell>
      <main className="relative isolate grid min-h-[80vh] place-items-center overflow-hidden px-5 pt-24">
        <GradientMesh />
        <GridPattern size={44} fade="radial" />
        <div className="text-center">
          <GradientText as="p" animate="pan" className="text-8xl font-semibold tracking-tight sm:text-9xl">
            404
          </GradientText>
          <h1 className="mt-4 text-2xl font-semibold">Page not found</h1>
          <p className="mx-auto mt-2 max-w-sm text-muted-foreground">This page doesn&apos;t exist on umar.website.</p>
          <div className="mt-8 flex justify-center gap-3">
            <Link href="/" className={buttonVariants({ variant: "glow", pill: true })}>
              Back to portfolio
            </Link>
            <Link href="/#contact" className={buttonVariants({ variant: "glass", pill: true })}>
              Contact me
            </Link>
          </div>
        </div>
      </main>
    </SiteShell>
  );
}
