const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isContactEmail(value: string) {
    return emailPattern.test(value);
}

export function getContactConfig() {
    const recipient = process.env.CONTACT_TO?.trim();
    return {
        recipient: recipient && isContactEmail(recipient) ? recipient : undefined,
        apiKey: process.env.RESEND_API_KEY?.trim(),
        from: process.env.CONTACT_FROM?.trim() || "Darshan Dham Website <onboarding@resend.dev>",
    };
}
