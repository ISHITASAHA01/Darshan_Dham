"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Target, Eye, Heart } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

const cards = [
  { icon: Target, title: "mission_t", text: "mission_x" },
  { icon: Eye, title: "vision_t", text: "vision_x" },
  { icon: Heart, title: "values_t", text: "values_x" },
];

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <main>
      <section className="bg-[var(--surface-soft)] px-4 py-8 sm:px-6 sm:py-12">
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2">
          <div>
            <span aria-hidden="true" className="mb-3 block text-3xl">🛕</span>
            <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl">{t("about_title")}</h1>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-brown sm:text-lg">
              {t("about_sub")}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link href="/temples" className="mandir-button">
                {t("about_explore")} <ArrowRight aria-hidden="true" size={16} />
              </Link>
              <Link href="/calendar" className="mandir-button mandir-button-outline">{t("nav_calendar")}</Link>
            </div>
          </div>
          <div className="relative aspect-[16/8] overflow-hidden rounded-2xl border border-[var(--border)] shadow-sm lg:aspect-[16/9]">
            <Image
              src="/images/temples/akshardham-delhi.jpg"
              alt="Akshardham Temple, Delhi"
              fill
              sizes="(min-width: 1024px) 36rem, 100vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-12">
        <h2 className="font-heading text-3xl font-semibold">{t("about_h2")}</h2>
        <p className="mt-3 leading-relaxed text-brown">{t("about_p")}</p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-10 sm:px-6 md:grid-cols-3">
        {cards.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm"
          >
            <Icon aria-hidden="true" className="h-8 w-8 text-saffron" />
            <h3 className="mt-3 font-semibold">{t(title)}</h3>
            <p className="mt-1 text-sm text-brown">{t(text)}</p>
          </div>
        ))}
      </section>

      <section className="border-t border-[var(--border)] bg-[var(--surface-soft)] px-4 py-7 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <h2 className="font-heading text-xl font-semibold">{t("about_feedback")}</h2>
          <Link href="/contact" className="mandir-button">
            {t("nav_contact")} <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}