import Link from "next/link";
import { ArrowLeft, Camera, Download, Handshake, Lightbulb, MapPin, Music, Sparkles, Star, BookOpen, Trophy, Mail } from "lucide-react";
import photo from "../../../../public/images/me-s.jpg";
import { GradientMesh, GridPattern } from "@/components/ui/backgrounds";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { GradientText } from "@/components/ui/gradient-text";
import { about_me } from "@/utils/constants";
import { EMAIL, resumeUrl } from "../_data";
import { Gallery } from "./gallery";

const details = [
  { label: "Full name", value: "Umar Suhail" },
  { label: "Also searched as", value: "Umer Suhail, Omer Suhail, Umar Sohail" },
  { label: "Role", value: "Lead Frontend Engineer" },
  { label: "Experience", value: "7+ years" },
  { label: "Education", value: "KMP College of Engineering" },
  { label: "Languages", value: "English, Hindi, Urdu, Malayalam, Tamil" },
  { label: "Nationality", value: "Indian" },
  { label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  { label: "Phone", value: "+971 551 912 074 · +971 568 323 258 · +91 949 765 6243", href: "tel:+971551912074" },
];

const values = [
  { icon: Lightbulb, title: "Innovation", text: "Always exploring new technologies and pushing boundaries." },
  { icon: Handshake, title: "Collaboration", text: "Great products come from teams that trust each other." },
  { icon: Star, title: "Excellence", text: "Quality in the details, in every release." },
  { icon: BookOpen, title: "Learning", text: "Growing and adapting to stay ahead." },
];

const hobbies = [
  { icon: Trophy, title: "Cricket", text: "Occasional matches for fun and team bonding." },
  { icon: Music, title: "Music", text: "Exploring genres to fuel creativity and focus." },
  { icon: Camera, title: "Photography", text: "Capturing moments — and planning to go further with it." },
];

const places = [
  { tag: "Current", title: "Abu Dhabi, UAE", text: "Lead Frontend Engineer at Emirates Face Recognition (EFR)." },
  { tag: "Hometown", title: "Thrissur, Kerala", text: "Where it started. Open to remote work and relocation." },
];

export default function AboutPage() {
  return (
    <main>
      <section className="relative isolate overflow-hidden px-5 pb-16 pt-32 sm:pt-40">
        <GradientMesh />
        <GridPattern size={44} fade="radial" />
        <div className="mx-auto max-w-6xl">
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="size-4" /> Home
          </Link>
          <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <Badge variant="glass" size="lg">
                <Sparkles className="size-3.5" /> About me
              </Badge>
              <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">
                Get to know <GradientText animate="pan">me better</GradientText>
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{about_me}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={resumeUrl} download className={buttonVariants({ variant: "glow", size: "lg", pill: true })}>
                  <Download /> Download CV
                </a>
                <Link href="/#contact" className={buttonVariants({ variant: "glass", size: "lg", pill: true })}>
                  <Mail /> Let&apos;s connect
                </Link>
              </div>
            </div>
            <Gallery fallback={photo} />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-16 lg:grid-cols-[1.4fr_1fr]">
        <Card variant="elevated" className="p-6 sm:p-8">
          <h2 className="text-xl font-semibold">Personal details</h2>
          <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {details.map((d) => (
              <div key={d.label} className={d.label === "Phone" ? "sm:col-span-2" : undefined}>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">{d.label}</dt>
                <dd className="mt-1 font-medium">
                  {d.href ? (
                    <a href={d.href} className="hover:text-primary">
                      {d.value}
                    </a>
                  ) : (
                    d.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Card>
        <div className="grid gap-6">
          {places.map((p, i) => (
            <Card key={p.title} variant={i === 0 ? "gradient" : "default"} className="p-6">
              <Badge variant={i === 0 ? "gradient" : "outline"} size="sm">
                {p.tag}
              </Badge>
              <h3 className="mt-3 flex items-center gap-2 text-lg font-semibold">
                <MapPin className="size-4 text-primary" /> {p.title}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.text}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <p className="text-gradient text-xs font-semibold uppercase tracking-[0.2em]">What drives me</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight">Values</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <Card key={v.title} variant="soft" className="p-6">
              <span className="grid size-10 place-items-center rounded-xl bg-gradient text-gradient-foreground">
                <v.icon className="size-5" />
              </span>
              <h3 className="mt-4 font-semibold">{v.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{v.text}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24 pt-8">
        <p className="text-gradient text-xs font-semibold uppercase tracking-[0.2em]">Off the clock</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight">Hobbies</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {hobbies.map((h) => (
            <Card key={h.title} interactive className="p-6">
              <h.icon className="size-6 text-primary" />
              <h3 className="mt-4 font-semibold">{h.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{h.text}</p>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
