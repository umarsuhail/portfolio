"use client";
import { Send } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/toast";

/** Sends a call-back request to /api/callback-request. Name and phone are required. */
export function ContactForm() {
  const { toast } = useToast();
  const [sending, setSending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setSending(true);
    try {
      const res = await fetch("/api/callback-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      toast({ title: "Thanks — message received", description: "I'll get back to you soon.", variant: "success" });
    } catch {
      toast({
        title: "That didn't send",
        description: "Please try again, or email umarsuhail112@gmail.com.",
        variant: "destructive",
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <Card variant="gradient" className="p-6">
      <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="c-name">Name</Label>
          <Input id="c-name" name="name" required autoComplete="name" placeholder="Your name" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="c-phone">Phone</Label>
          <Input id="c-phone" name="phone" type="tel" required autoComplete="tel" placeholder="+971 …" />
        </div>
        <div className="grid gap-2 sm:col-span-2">
          <Label htmlFor="c-email">
            Email <span className="font-normal text-muted-foreground">(optional)</span>
          </Label>
          <Input id="c-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" />
        </div>
        <div className="grid gap-2 sm:col-span-2">
          <Label htmlFor="c-msg">
            Message <span className="font-normal text-muted-foreground">(optional)</span>
          </Label>
          <Textarea id="c-msg" name="message" rows={4} placeholder="The role, or what you'd like to build" />
        </div>
        <Button type="submit" variant="gradient" pill disabled={sending} className="sm:col-span-2 sm:justify-self-start">
          {sending ? <Spinner className="size-4" /> : <Send />} {sending ? "Sending…" : "Send message"}
        </Button>
      </form>
    </Card>
  );
}
