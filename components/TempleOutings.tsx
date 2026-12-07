import { ArrowDown, ArrowUpRight, Compass, Map, MapPin } from "lucide-react";
import { templeOutings } from "@/data/temple-outings";

type TempleLocation = {
    slug: string;
    name: string;
    city: string;
    state: string;
    lat: number;
    lng: number;
};

function mapsUrl(action: "search" | "dir" | "@", params: Record<string, string>) {
    return `https://www.google.com/maps/${action}/?${new URLSearchParams({ api: "1", ...params })}`;
}

export default function TempleOutings({ temple }: { temple: TempleLocation }) {
    const outings = Object.hasOwn(templeOutings, temple.slug) ? templeOutings[temple.slug] : undefined;
    const area = [temple.city, temple.state, "India"].filter(Boolean).join(", ");
    const coordinates = Number.isFinite(temple.lat) && Number.isFinite(temple.lng) && (temple.lat !== 0 || temple.lng !== 0)
        ? `${temple.lat},${temple.lng}`
        : undefined;
    const origin = coordinates ?? `${temple.name}, ${area}`;
    const groups = outings ? [
        { id: "nearby-stops", title: "Nearby stops", icon: MapPin, places: outings.nearby },
        { id: "longer-outings", title: "Longer outings", icon: Compass, places: outings.farther },
    ] : [];

    return (
        <section id="after-darshan" aria-labelledby="after-darshan-heading" className="mt-10 scroll-mt-32 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-6">
            <h2 id="after-darshan-heading" className="flex items-center gap-2 font-heading text-2xl font-semibold">
                <Compass aria-hidden="true" className="size-6 shrink-0 text-saffron" />
                Explore After Darshan
            </h2>
            <p className="mt-2 text-sm text-[var(--muted)]">Find a quick stop near the mandir or plan a longer outing.</p>

            {outings && (
                <>
                    <nav aria-label="Outing options" className="mt-4 flex flex-wrap gap-2">
                        {groups.map(({ id, title, icon: Icon }) => (
                            <a key={id} href={`#${id}`} className={`mandir-button ${id === "longer-outings" ? "mandir-button-outline" : ""}`}>
                                <Icon aria-hidden="true" size={16} /> {title}
                                <ArrowDown aria-hidden="true" size={14} />
                            </a>
                        ))}
                    </nav>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                        {groups.map(({ id, title, icon: Icon, places }) => (
                            <section key={id} id={id} aria-labelledby={`${id}-heading`} className={`min-w-0 scroll-mt-36 rounded-xl border border-[var(--border)] p-4 target:ring-2 target:ring-saffron ${id === "nearby-stops" ? "bg-[var(--surface-soft)]" : "bg-background"}`}>
                                <h3 id={`${id}-heading`} className="flex items-center gap-2 font-semibold">
                                    <Icon aria-hidden="true" size={17} className="text-saffron" /> {title}
                                </h3>
                                <ul className="mt-2 divide-y divide-[var(--border)]">
                                    {places.map((place) => {
                                        const destination = `${place.name}, ${place.location}`;
                                        const href = outings.mapOnly
                                            ? mapsUrl("search", { query: destination })
                                            : mapsUrl("dir", { origin: outings.routeStart ?? origin, destination });
                                        return (
                                            <li key={place.name}>
                                                <a href={href} target="_blank" rel="noopener noreferrer" className="group flex min-h-14 items-center justify-between gap-2 py-2 text-sm hover:text-saffron">
                                                    <span>
                                                        <span className="block font-medium group-hover:underline">{place.name}</span>
                                                        <span className="block text-xs text-[var(--muted)]">{place.category}</span>
                                                    </span>
                                                    <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-saffron" />
                                                </a>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </section>
                        ))}
                        {outings.routeStart && <p className="text-xs text-[var(--muted)] sm:col-span-2">Suggested routes start from {outings.routeStart}.</p>}
                    </div>
                </>
            )}

            {!outings && (
                <div className="mt-4 flex flex-wrap gap-2">
                    <a href={mapsUrl("search", { query: `tourist attractions near ${temple.name}, ${area}` })} target="_blank" rel="noopener noreferrer" className="mandir-button">
                        <MapPin aria-hidden="true" size={16} /> Find nearby attractions
                    </a>
                    <a
                        href={coordinates
                            ? mapsUrl("@", { map_action: "map", center: coordinates, zoom: "9" })
                            : mapsUrl("search", { query: area })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mandir-button mandir-button-outline"
                    >
                        <Map aria-hidden="true" size={16} /> Open regional map
                    </a>
                </div>
            )}
            {outings && (
                <a href={outings.source} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex text-xs text-[var(--muted)] underline underline-offset-2">
                    Tourism guide
                </a>
            )}
        </section>
    );
}
