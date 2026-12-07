import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin, Music, Flower2 } from "lucide-react";
import BrowseByState from "@/components/BrowseByState";
import Hero from "@/components/Hero";
import PopularTemples from "@/components/PopularTemples";
import { getAllTemples, getStates } from "@/lib/temples-db";
import {
  TodayPanchangStrip,
  TodayMantra,
  FestivalCountdown,
  DigitalMala,
  MeditationTimer,
} from "@/components/home/HomeExtras";

export const revalidate = 60;

const features = [
  { title: "Hindu Calendar", description: "Daily Panchang and upcoming festivals", action: "View calendar", href: "/calendar", icon: CalendarDays, style: "calendar" },
  { title: "Bhajan & Aarti", description: "Devotional songs and lyrics", action: "Explore bhajans", href: "/temples/krishna-janmabhoomi-mathura#bhajan-aarti", icon: Music, style: "bhajan" },
  { title: "Meditation", description: "A guided timer for your daily practice", action: "Start meditation", href: "#meditation", icon: Flower2, style: "meditation" },
];

export default async function Home() {
  const [states, temples] = await Promise.all([getStates(), getAllTemples()]);
  const shortcuts = [
    { href: "/temples", icon: null, label: `${temples.length} Temples`, detail: "Across India" },
    { href: "/states", icon: MapPin, label: `${states.length} States & UTs`, detail: "Browse by state" },
    ...features.map(({ href, icon, title, description }) => ({ href, icon, label: title, detail: description })),
  ];

  return (
    <main className="mandir-home">
      <Hero states={states} />
      <nav aria-label="Explore Darshan Dham" className="mandir-shortcuts">
        {shortcuts.map(({ href, icon: Icon, label, detail }) => (
          <Link href={href} key={href}>
            {Icon ? <Icon size={27} aria-hidden="true" /> : <span aria-hidden="true" className="shrink-0 text-2xl leading-none">🛕</span>}
            <span><strong>{label}</strong><small>{detail}</small></span>
          </Link>
        ))}
      </nav>

      <PopularTemples />

      <div className="mandir-features">
        {features.map(({ title, description, action, href, icon: Icon, style }) => (
          <article className={`mandir-feature mandir-feature-${style}`} key={title}>
            <h2><Icon aria-hidden="true" /> {title}</h2>
            <p>{description}</p>
            <Link href={href} className="mandir-button">{action} <ArrowRight size={16} aria-hidden="true" /></Link>
          </article>
        ))}
      </div>

      <div className="mandir-devotion">
        <p lang="hi">॥ भक्ति ही शक्ति है ॥</p>
        <Link href="/about" className="mandir-button mandir-button-outline">About Darshan Dham <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6">
        <TodayPanchangStrip />
        <TodayMantra />
      </div>
      <BrowseByState states={states} />
      <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6">
        <FestivalCountdown />
        <DigitalMala />
        <div id="meditation" className="scroll-mt-28"><MeditationTimer /></div>
      </div>
    </main>
  );
}
