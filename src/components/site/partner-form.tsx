"use client";

import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/form";
import { cn } from "@/lib/utils";
import { segments, type SegmentId } from "@/content/partner";

type Status = { state: "idle" | "sending" | "sent" | "error"; message?: string };

/** Partner enquiry form. The only sizeable client island on the site. */
export function PartnerForm() {
  const [segmentId, setSegmentId] = useState<SegmentId>("ministry");
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const segment = segments.find((s) => s.id === segmentId)!;

  // Preselect a segment from the URL hash (/partner#church etc.).
  useEffect(() => {
    const pick = () => {
      const id = window.location.hash.slice(1) as SegmentId;
      if (segments.some((s) => s.id === id)) setSegmentId(id);
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ state: "sending" });
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("/api/partner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, segment: segmentId }),
      });
      const json = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error ?? "Something went wrong.");
      setStatus({ state: "sent" });
    } catch (err) {
      setStatus({ state: "error", message: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  if (status.state === "sent") {
    return (
      <div role="status" className="rounded-xl border bg-card p-8 sm:p-10">
        <CheckCircle2 className="size-8 text-success" aria-hidden />
        <h3 className="mt-4 text-2xl font-semibold">Thank you — we&apos;ve received your message</h3>
        <p className="mt-2 leading-relaxed text-muted-foreground">
          Our {segment.routedTo} team will reply {segment.responseTime}.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-xl border bg-card p-6 sm:p-10" noValidate={false}>
      <fieldset>
        <legend className="text-lg font-semibold">How would you like to partner?</legend>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {segments.map((s) => (
            <label
              key={s.id}
              className={cn(
                "cursor-pointer rounded-lg border p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring/40",
                segmentId === s.id ? "border-primary bg-secondary/60" : "hover:bg-muted/60",
              )}
            >
              <input
                type="radio"
                name="segment-choice"
                value={s.id}
                checked={segmentId === s.id}
                onChange={() => setSegmentId(s.id)}
                className="sr-only"
              />
              <span className="block font-medium">{s.title}</span>
            </label>
          ))}
        </div>
        <p className="mt-4 text-[0.95rem] leading-relaxed text-muted-foreground">{segment.text}</p>
      </fieldset>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Full name</Label>
          <Input id="name" name="name" required autoComplete="name" />
        </div>
        <div>
          <Label htmlFor="organisation">Organisation or church, and your role</Label>
          <Input id="organisation" name="organisation" autoComplete="organization" />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required autoComplete="email" />
        </div>
        <div>
          <Label htmlFor="location">City and country</Label>
          <Input id="location" name="location" autoComplete="address-level2" />
        </div>
        <div>
          <Label htmlFor="phone">Phone (optional)</Label>
          <Input id="phone" name="phone" type="tel" autoComplete="tel" />
        </div>
        <div>
          <Label htmlFor="channel">Best way to reach you</Label>
          <Select id="channel" name="channel" defaultValue="Email">
            <option>Email</option>
            <option>Telegram</option>
            <option>WhatsApp</option>
            <option>Phone call</option>
          </Select>
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="interest">{segment.interestLabel}</Label>
          <Select id="interest" name="interest" key={segment.id}>
            {segment.interests.map((i) => (
              <option key={i}>{i}</option>
            ))}
          </Select>
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="message">Tell us a little more</Label>
          <Textarea id="message" name="message" required />
        </div>
      </div>

      {/* Honeypot: hidden from people, tempting to bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <label className="mt-6 flex items-start gap-3 text-sm text-muted-foreground">
        <input type="checkbox" name="consent" required className="mt-0.5 size-4 accent-[var(--primary)]" />
        <span>I agree that DS Ethiopia may contact me about this enquiry.</span>
      </label>

      {status.state === "error" && (
        <p role="alert" className="mt-4 text-sm text-destructive">
          {status.message}
        </p>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg" disabled={status.state === "sending"}>
          {status.state === "sending" ? "Sending…" : "Send"}
        </Button>
        <p className="text-sm text-muted-foreground">
          Goes to our {segment.routedTo} team · reply {segment.responseTime}
        </p>
      </div>
    </form>
  );
}
