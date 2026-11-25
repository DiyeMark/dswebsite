import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { PageHero } from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { CtaBand } from "@/components/site/cta-band";
import { trainingPackages } from "@/content/training";
import { site } from "@/content/site";
import { photos, screens } from "@/content/media";
import { PhotoGrid } from "@/components/site/photo-grid";
import Image from "next/image";

export const metadata: Metadata = {
  title: "For Churches",
  description: "Training packages and the Yotor church management system for Ethiopian churches and denominations.",
};

const yotorFeatures = [
  "Member records, families and spiritual journeys",
  "Ministry teams and home fellowships",
  "Messages by SMS, Telegram and WhatsApp",
  "Tithes, offerings, budgets and payroll",
  "HR, assets and reports for denominations",
  "Web, Android and iOS",
];

export default function ForChurchesPage() {
  return (
    <>
      <PageHero
        eyebrow="For churches"
        title="Equip your church for the digital age"
        intro="Practical training for your members and leaders, and Yotor — church management built in Ethiopia, for Ethiopian churches."
        image={photos.churchTraining}
      >
        <Link href="/partner#church" className={buttonVariants()}>
          Request training
        </Link>
        <a href={site.links.yotor} className={buttonVariants({ variant: "outline" })}>
          Try Yotor
        </a>
      </PageHero>

      <Section id="yotor">
        <div className="grid grid-cols-1 gap-10 rounded-2xl border bg-card p-8 sm:p-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary/80">Yotor · ዮቶር</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Lead your congregation, not your spreadsheets</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Yotor brings members, teams, communication and finance into one secure system, so leaders can spend
              their time on people.
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-6">
              <div className="flex flex-col-reverse border-t-2 border-accent pt-3">
                <dt className="text-sm text-muted-foreground">churches using Yotor</dt>
                <dd className="text-3xl font-semibold">289</dd>
              </div>
              <div className="flex flex-col-reverse border-t-2 border-accent pt-3">
                <dt className="text-sm text-muted-foreground">leaders and staff on the system</dt>
                <dd className="text-3xl font-semibold">876</dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={site.links.yotor} className={buttonVariants()}>
                Join the pre-trial at yotor.church
              </a>
              <Link href="/impact/yotor" className={buttonVariants({ variant: "outline" })}>
                Read the story
              </Link>
            </div>
          </div>
          <div className="grid content-start gap-4">
          <div className="relative aspect-[16/9] overflow-hidden rounded-xl border bg-muted">
            <Image src={screens.yotorApp.src} alt={screens.yotorApp.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" placeholder="blur" className="object-cover object-top" />
          </div>
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {yotorFeatures.map((f) => (
              <li key={f} className="flex items-start gap-3 rounded-lg bg-muted/60 px-4 py-3.5">
                <Check className="mt-0.5 size-5 shrink-0 text-success" aria-hidden />
                <span>{f}</span>
              </li>
            ))}
          </ul>
          </div>
        </div>
      </Section>

      <Section
        id="training"
        tone="muted"
        eyebrow="Training"
        title="Training packages"
        intro="Delivered in your church, on campus or online. Digital Purity is our most requested training among churches, fellowships and schools."
      >
        <div className="mb-10">
          <PhotoGrid
            items={[
              { ...photos.trainingSession, caption: "Digital Purity and Digital Parenting training" },
              { ...photos.campusRetreat2023, caption: "Campus leaders retreat, 2023" },
              { ...photos.regionalSummit2022, caption: "Regional Digital Mission Summit, 2022" },
            ]}
          />
        </div>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {trainingPackages.map((t) => (
            <li key={t.name} className="flex flex-col rounded-xl border bg-card p-6">
              <h3 className="text-lg font-semibold">{t.name}</h3>
              <p className="mt-1 text-sm font-medium text-primary/80">{t.audience}</p>
              <p className="mt-3 leading-relaxed text-muted-foreground">{t.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand
        title="Bring training to your church"
        text="Tell us about your church and we'll call you within three working days."
        primary={{ label: "Request training", href: "/partner#church" }}
        secondary={{ label: "Try Yotor", href: site.links.yotor }}
      />
    </>
  );
}
