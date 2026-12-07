import { NextResponse } from "next/server";
import { Resend } from "resend";
import { getContactConfig, isContactEmail } from "@/lib/contact-config";

export const runtime = "nodejs";

const hits = new Map<string, number[]>();

function tooMany(ip: string) {
    const now = Date.now();
    const recent = (hits.get(ip) ?? []).filter(
        (t) => now - t < 10 * 60 * 1000
    );

    recent.push(now);
    hits.set(ip, recent);

    return recent.length > 5;
}

const esc = (s: string) =>
    s.replace(
        /[&<>"']/g,
        (c) =>
            ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;",
            } as Record<string, string>)[c]
    );

export async function POST(req: Request) {
    let body: unknown;

    try {
        body = await req.json();
    } catch {
        return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    if (!body || typeof body !== "object") {
        return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }

    const { name: sender, email: address, message: content, website } = body as Record<string, unknown>;

    if (typeof website === "string" && website.trim()) {
        return NextResponse.json({ ok: true });
    }

    const name = typeof sender === "string" ? sender.trim().replace(/[\r\n]+/g, " ").slice(0, 100) : "";
    const email = typeof address === "string" ? address.trim().slice(0, 150) : "";
    const message = typeof content === "string" ? content.trim().slice(0, 3000) : "";

    if (!name || !message || !isContactEmail(email)) {
        return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }

    const { apiKey, recipient, from } = getContactConfig();

    if (!apiKey || !recipient) {
        return NextResponse.json(
            { error: "Online messages are temporarily unavailable" },
            { status: 503 }
        );
    }

    const ip =
        req.headers
            .get("x-forwarded-for")
            ?.split(",")[0]
            ?.trim() ?? "unknown";

    if (tooMany(ip)) {
        return NextResponse.json(
            { error: "Too many requests" },
            { status: 429 }
        );
    }

    try {
        const resend = new Resend(apiKey);

        const { error } = await resend.emails.send({
            from,
            to: [recipient],
            replyTo: email,
            subject: `New message from ${name}`,
            text: `Name: ${name}
Email: ${email}

${message}`,
            html: `
                <p><b>Name:</b> ${esc(name)}</p>
                <p><b>Email:</b> ${esc(email)}</p>
                <p style="white-space: pre-wrap">${esc(message)}</p>
            `,
        });

        if (error) {
            console.error("Resend error:", error);

            return NextResponse.json(
                { error: "Could not send" },
                { status: 502 }
            );
        }

        return NextResponse.json({ ok: true });
    } catch (err) {
        console.error("Contact form mail error:", err);

        return NextResponse.json(
            { error: "Could not send" },
            { status: 502 }
        );
    }
}