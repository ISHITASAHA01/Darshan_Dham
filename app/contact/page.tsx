import ContactForm from "@/components/ContactForm";
import { getContactConfig } from "@/lib/contact-config";

export const dynamic = "force-dynamic";

export default function ContactPage() {
    const { recipient, apiKey } = getContactConfig();

    return <ContactForm recipient={recipient} online={Boolean(recipient && apiKey)} />;
}
