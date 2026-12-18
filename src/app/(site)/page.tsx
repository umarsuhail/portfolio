import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Briefcase, Download, Mail, MapPin, MessageCircle, Sparkles } from "lucide-react";
import photo from "../../../public/images/me-s.jpg";
import { GradientMesh, GridPattern, Noise } from "@/components/ui/backgrounds";
import { Badge } from "@/components/ui/badge";
import { BorderBeam } from "@/components/ui/border-beam";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { GradientText } from "@/components/ui/gradient-text";
import { Marquee } from "@/components/ui/marquee";
import { NumberTicker } from "@/components/ui/number-ticker";
import { cn } from "@/components/ui/utils";
import { GithubIcon, LinkedinIcon } from "./_components/brand-icons";
import { AskAssistant } from "./_components/ask-assistant";
import { ContactForm } from "./_components/contact-form";
import { Faq } from "./_components/faq";
import { companies, EMAIL, experiences, faqs, projects, resumeUrl, skillGroups, socials, stats, WHATSAPP } from "./_data";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

function SectionHead({ id, eyebrow, title, text }: { id?: string; eyebrow: string; title: React.ReactNode; text?: string }) {
  return (
    <div id={id} className="mb-10 max-w-2xl">
      <p className="text-gradient text-xs font-semibold uppercase tracking-[0.2em]">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {text ? <p className="mt-3 text-muted-foreground">{text}</p> : null}
    </div>
  );
}

export default function Home() {
  const [featured, ...rest] = projects;
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden px-5 pb-20 pt-32 sm:pt-40">
        <GradientMesh />
        <GridPattern size={44} fade="radial" />
        <Noise />
        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <Badge variant="glass" size="lg" dot="pulse" className="text-success">
              <span className="text-foreground">Open to senior frontend roles · UAE &amp; remote</span>
            </Badge>
            <h1 className="mt-6 text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              Hi, I&apos;m Umar.
              <br />
              I build <GradientText animate="pan">interfaces</GradientText> people trust.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Lead Frontend Engineer with 7+ years in React, Next.js and TypeScript. I design and ship fast, accessible
              products — from multi-tenant dashboards at Emirates Face Recognition to my own UI library, native-kit.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={resumeUrl} download className={buttonVariants({ variant: "glow", size: "lg", pill: true })}>
                <Download /> Download CV
              </a>
              <a href="#contact" className={buttonVariants({ variant: "glass", size: "lg", pill: true })}>
                Let&apos;s talk <ArrowRight />
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-4" /> Abu Dhabi, UAE
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Briefcase className="size-4" /> Emirates Face Recognition
              </span>
              <a href={socials[0].href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-foreground">
                <LinkedinIcon className="size-4" /> LinkedIn
              </a>
              <a href={socials[1].href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-foreground">
                <GithubIcon className="size-4" /> GitHub
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient opacity-30 blur-3xl" aria-hidden="true" />
            <Card variant="glow" className="relative overflow-hidden rounded-[2rem] p-2">
              <Image
                src={photo}
                alt="Umar Suhail"
                priority
                placeholder="blur"
                sizes="(min-width: 1024px) 384px, 90vw"
                className="aspect-[4/5] w-full rounded-[1.6rem] object-cover"
              />
              <div className="surface absolute inset-x-5 bottom-5 flex items-center gap-3 rounded-2xl border p-3">
                <span className="grid size-10 place-items-center rounded-xl bg-gradient text-gradient-foreground">
                  <Sparkles className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold">Lead Frontend Engineer</p>
                  <p className="truncate text-xs text-muted-foreground">React · Next.js · TypeScript · Design systems</p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-3 md:grid-cols-4">
          {stats.map((s) => (
            <Card key={s.label} variant="default" className="p-5">
              <NumberTicker value={s.value} suffix={s.suffix} className="text-3xl font-semibold tracking-tight sm:text-4xl" />
              <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Where I've worked */}
      <section aria-label="Companies" className="border-y border-border py-8">
        <Marquee pauseOnHover duration={35} gap="3rem">
          {companies.map((c) => (
            <span key={c} className="whitespace-nowrap text-lg font-semibold tracking-tight text-muted-foreground">
              {c}
            </span>
          ))}
        </Marquee>
      </section>

      {/* Experience */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <SectionHead id="experience" eyebrow="Experience" title="Seven years of shipping frontends" text="From UI developer to team lead to building enterprise dashboards in Abu Dhabi." />
        <ol className="relative grid gap-6 before:absolute before:bottom-2 before:left-[11px] before:top-2 before:w-px before:bg-gradient before:[--gradient-angle:180deg] md:before:left-[calc(12rem+11px)]">
          {experiences.map((e, i) => (
            <li key={e.company} className="relative grid gap-4 pl-10 md:grid-cols-[12rem_1fr] md:pl-0">
              <div className="md:pr-10 md:text-right">
                <p className="text-sm font-medium">{e.period}</p>
                <p className="text-xs text-muted-foreground">{e.location}</p>
              </div>
              <span
                aria-hidden="true"
                className={cn(
                  "absolute left-1 top-1 size-[22px] rounded-full border-4 border-background md:left-[12rem]",
                  i === 0 ? "bg-gradient glow-sm" : "bg-muted-foreground/60"
                )}
              />
              <Card variant={i === 0 ? "gradient" : "default"} className="p-6 md:ml-10">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-semibold">{e.title}</h3>
                  <span className="text-muted-foreground">· {e.company}</span>
                  {i === 0 ? <Badge variant="soft" dot="pulse">Current</Badge> : null}
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{e.description}</p>
                <ul className="mt-4 grid gap-2 text-sm">
                  {e.achievements.slice(0, 3).map((a) => (
                    <li key={a} className="flex gap-2">
                      <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-gradient" />
                      {a}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {e.technologies.map((t) => (
                    <Badge key={t} variant="outline" size="sm">
                      {t}
                    </Badge>
                  ))}
                </div>
              </Card>
            </li>
          ))}
        </ol>
      </section>

      {/* Projects */}
      <section className="relative isolate overflow-hidden py-24">
        <GradientMesh className="opacity-60" />
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead id="projects" eyebrow="Selected work" title="Projects" text="Products I've led or built — at work and on my own." />
          <div className="grid gap-5 lg:grid-cols-2">
            {[featured, rest[0]].map((p) => (
              <ProjectCard key={p.name} project={p} large />
            ))}
          </div>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {rest.slice(1).map((p) => (
              <ProjectCard key={p.name} project={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <SectionHead id="skills" eyebrow="Skills" title="What I bring to a team" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((g) => (
            <Card key={g.title} variant="soft" className="p-6">
              <h3 className="font-semibold">{g.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s}>
                    <Badge variant="glass">{s}</Badge>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
        <Card variant="elevated" className="relative mt-6 flex flex-col items-start gap-4 overflow-hidden p-6 sm:flex-row sm:items-center">
          <p className="flex-1 text-lg font-medium">
            Also available for select freelance work — <span className="text-gradient">dashboards, design systems</span> and Next.js apps.
          </p>
          <a href="#contact" className={buttonVariants({ variant: "gradient-outline", pill: true })}>
            Discuss a project <ArrowRight />
          </a>
          <BorderBeam duration={9} />
        </Card>
      </section>

      {/* FAQ + contact */}
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-24 lg:grid-cols-2">
        <div>
          <SectionHead eyebrow="FAQ" title="Questions recruiters ask" />
          <Faq items={faqs} />
          <AskAssistant />
        </div>
        <div>
          <SectionHead id="contact" eyebrow="Contact" title={<>Let&apos;s build something <span className="text-gradient">great</span></>} text="Hiring for a frontend role, or have a project in mind? Leave your details and I'll call you back." />
          <ContactForm />
          <div className="mt-6 flex flex-wrap gap-2">
            <a href={`mailto:${EMAIL}`} className={buttonVariants({ variant: "outline", size: "sm", pill: true })}>
              <Mail /> {EMAIL}
            </a>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className={buttonVariants({ variant: "outline", size: "sm", pill: true })}>
              <MessageCircle /> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

function ProjectCard({ project: p, large }: { project: (typeof projects)[number]; large?: boolean }) {
  const body = (
    <>
      <div className={cn("relative overflow-hidden rounded-xl border border-border bg-muted", large ? "aspect-[16/10]" : "aspect-[16/11]")}>
        <Image
          src={p.image}
          alt={`${p.name} screenshot`}
          placeholder="blur"
          sizes={large ? "(min-width: 1024px) 560px, 95vw" : "(min-width: 1024px) 360px, (min-width: 640px) 45vw, 95vw"}
          className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium text-gradient">{p.tag}</p>
          <h3 className={cn("mt-1 font-semibold tracking-tight", large ? "text-xl" : "text-base")}>{p.name}</h3>
        </div>
        {p.href ? <ArrowUpRight className="mt-1 size-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /> : null}
      </div>
      <p className="mt-2 text-sm text-muted-foreground">{p.summary}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {p.stack.map((s) => (
          <Badge key={s} variant="soft" size="sm">
            {s}
          </Badge>
        ))}
      </div>
    </>
  );
  const cls = "group block h-full p-3 pb-5";
  return (
    <Card variant={large ? "glow" : "default"} interactive={!!p.href} className="h-full">
      {p.href ? (
        <a href={p.href} target="_blank" rel="noreferrer" className={cls}>
          {body}
        </a>
      ) : (
        <div className={cls}>{body}</div>
      )}
    </Card>
  );
}
