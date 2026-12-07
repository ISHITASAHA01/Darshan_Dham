"use client";

import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { locState } from "@/i18n/localize";

export default function Hero({
  states,
}: {
  states: { name: string; slug: string }[];
}) {
  const { t, lang } = useLanguage();

  return (
    <section className="mandir-hero">
      <div className="mandir-hero-content">
        <p className="mandir-invocation" lang="sa">॥ ॐ नमः शिवाय ॥</p>
        <p className="font-heading text-2xl font-semibold sm:text-4xl">{t("hero_welcome")}</p>
        <h1 className="font-heading font-bold">DARSHAN DHAM</h1>
        <p className="max-w-md text-sm leading-relaxed sm:text-base">{t("hero_subtext")}</p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Link href="/temples" className="mandir-button">
            {t("nav_temples")} <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <details className="mandir-hero-search">
            <summary className="mandir-button mandir-button-outline">
              <Search size={16} aria-hidden="true" /> {t("search_button")}
            </summary>
            <form action="/temples" className="mt-2 grid gap-2 rounded-xl bg-[var(--surface)] p-3 text-foreground shadow-lg">
              <input className="rounded-lg border border-[var(--border)] px-3 py-2" name="q" aria-label={t("hero_search_placeholder")} placeholder={t("hero_search_placeholder")} />
              <select className="rounded-lg border border-[var(--border)] px-3 py-2" name="state" aria-label={t("hero_all_states")}>
                <option value="">{t("hero_all_states")}</option>
                {states.map((state) => (
                  <option key={state.slug} value={state.name}>{locState(state.name, lang)}</option>
                ))}
              </select>
              <button className="mandir-button" type="submit">{t("search_button")}</button>
            </form>
          </details>
        </div>
      </div>
    </section>
  );
}
