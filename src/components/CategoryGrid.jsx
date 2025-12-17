import Image from "next/image";
import Link from "next/link";

const categories = [
    {
        name: "Indoor Lighting",
        image: "/cat-lighting.png",
        link: "#",
        colSpan: "md:col-span-1",
    },
    {
        name: "Home Decor",
        image: "/cat-decor.png",
        link: "#",
        colSpan: "md:col-span-1",
    },
    {
        name: "Outdoor Lights",
        image: "/cat-outdoor.png",
        link: "#",
        colSpan: "md:col-span-1",
    },
    {
        name: "Botanicals",
        image: "/cat-plants.png",
        link: "#",
        colSpan: "md:col-span-1",
    },
];

export default function CategoryGrid() {
    return (
        <section className="py-24 px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="font-serif text-3xl md:text-4xl text-neutral-900 mb-4">
                    Explore Our Categories
                </h2>
                <p className="text-neutral-500 font-light text-lg">
                    Thoughtfully designed pieces for every corner of your home.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 h-auto md:h-[500px]">
                {categories.map((cat, idx) => (
                    <Link
                        key={idx}
                        href={cat.link}
                        className={`group relative overflow-hidden h-[300px] md:h-auto w-full ${cat.colSpan}`}
                    >
                        <Image
                            src={cat.image}
                            alt={cat.name}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                        <div className="absolute bottom-6 left-6 text-white">
                            <h3 className="font-serif text-2xl font-medium mb-2">{cat.name}</h3>
                            <span className="text-sm tracking-widest border-b border-white pb-0.5 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                                EXPLORE
                            </span>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}
