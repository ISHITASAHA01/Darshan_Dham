"use client";

import { useState, type FormEvent } from "react";
import { Mail, Send } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageContext";

type Status = "idle" | "sending" | "sent" | "unavailable" | "limited" | "invalid" | "error";

const inputClass = "mt-1.5 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-base text-foreground";

export default function ContactForm({ recipient, online }: { recipient?: string; online: boolean }) {
    const [status, setStatus] = useState<Status>("idle");
    const { t } = useLanguage();
    const unavailable = !online || status === "unavailable";
    const statusText = {
        idle: "",
        sending: t("sending"),
        sent: t("thanks_msg"),
        unavailable: "",
        limited: t("contact_retry_later"),
        invalid: t("contact_invalid"),
        error: t("send_error"),
    };

    function openDraft(fields: FormData) {
        const subject = encodeURIComponent("Feedback for Darshan Dham");
        const body = encodeURIComponent(`${fields.get("message")}\n\n${fields.get("name")}\n${fields.get("email")}`);
        window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    }

    async function onSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (status === "sending" || !recipient) return;
        const form = event.currentTarget;
        const fields = new FormData(form);

        if (unavailable) {
            openDraft(fields);
            return;
        }

        setStatus("sending");
        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(Object.fromEntries(fields)),
            });
            if (response.ok) {
                form.reset();
                setStatus("sent");
            } else if (response.status === 503 || response.status === 502) {
                setStatus("unavailable");
            } else if (response.status === 429) {
                setStatus("limited");
            } else {
                setStatus(response.status === 400 ? "invalid" : "error");
            }
        } catch {
            setStatus("error");
        }
    }

    return (
        <main className="bg-[var(--background)] px-4 py-10 sm:px-6 sm:py-16">
            <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
                <div>
                    <span className="mb-4 inline-flex rounded-xl bg-saffron-light p-3 text-saffron">
                        <Mail aria-hidden="true" size={24} />
                    </span>
                    <h1 className="font-heading text-4xl font-semibold sm:text-5xl">{t("contact_title")}</h1>
                    <p className="mt-3 max-w-sm leading-relaxed text-brown">{t("contact_sub")}</p>
                    {recipient && (
                        <a className="mt-5 inline-block break-all text-sm text-saffron underline underline-offset-4" href={`mailto:${recipient}`}>
                            {recipient}
                        </a>
                    )}
                    <Link href="/temples" className="mt-5 block w-fit text-sm font-medium text-saffron underline underline-offset-4">
                        {t("about_explore")}
                    </Link>
                </div>

                <section aria-labelledby="contact-form-heading" className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm sm:p-7">
                    <h2 id="contact-form-heading" className="mb-4 font-heading text-2xl font-semibold">{t("send_msg")}</h2>
                    <form onSubmit={onSubmit} aria-busy={status === "sending"} className="space-y-4">
                        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
                        <label className="block text-sm font-medium">
                            {t("your_name")}
                            <input name="name" required autoComplete="name" maxLength={100} className={inputClass} />
                        </label>
                        <label className="block text-sm font-medium">
                            {t("your_email")}
                            <input name="email" type="email" required autoComplete="email" maxLength={150} className={inputClass} />
                        </label>
                        <label className="block text-sm font-medium">
                            {t("your_message")}
                            <textarea name="message" required rows={5} maxLength={3000} className={inputClass} />
                        </label>
                        {status !== "idle" && status !== "sending" && status !== "unavailable" && (
                            <p role="status" className={`text-sm ${status === "sent" ? "text-brown" : "text-red-700 dark:text-red-300"}`}>
                                {statusText[status]}
                            </p>
                        )}
                        <button type="submit" disabled={status === "sending" || !recipient} className="mandir-button w-full disabled:cursor-not-allowed disabled:opacity-55">
                            <Send aria-hidden="true" size={16} />
                            {status === "sending" ? t("sending") : t("send_button")}
                        </button>
                        {unavailable && recipient && (
                            <p className="text-xs text-[var(--muted)]">{t("contact_email_app")}</p>
                        )}
                    </form>
                </section>
            </div>
        </main>
    );
}
