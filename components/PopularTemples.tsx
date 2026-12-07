import TempleCard from "./TempleCard";
import SectionHeader from "./SectionHeader";
import { getTempleImage } from "@/lib/temple-image";
import { getAllTemples } from "@/lib/temples-db";

const featuredSlugs = [
    "kedarnath-temple",
    "somnath-temple",
    "jagannath-temple-puri",
    "vaishno-devi-temple",
    "tirumala-venkateswara-temple",
];

export default async function PopularTemples() {
    const temples = await getAllTemples();
    const featured = featuredSlugs.flatMap((slug) => temples.find((temple) => temple.slug === slug) ?? []);

    return (
        <section className="mandir-temples">
            <SectionHeader
                titleKey="popular_temples"
                subKey="popular_temples_sub"
                linkKey="view_all_temples"
                href="/temples"
            />
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
                {featured.map((temple) => (
                    <TempleCard
                        key={temple.slug}
                        temple={{ ...temple, image: getTempleImage(temple.slug) ?? temple.image }}
                        featured
                    />
                ))}
            </div>
        </section>
    );
}
