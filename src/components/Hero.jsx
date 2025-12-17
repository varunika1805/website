import Image from "next/image";
import Link from "next/link";

export default function Hero() {
    return (
        <div className="relative w-full h-[80vh] bg-neutral-100 overflow-hidden">
            <Image
                src="/hero-luxury.png"
                alt="Luxury Living Room"
                fill
                className="object-cover"
                priority
            />
            <div className="absolute inset-0 bg-black/20" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
                <h1 className="font-serif text-5xl md:text-7xl font-medium tracking-tight mb-6 drop-shadow-lg">
                    Illuminate Your World
                </h1>
                <p className="max-w-xl text-lg md:text-xl font-light tracking-wide mb-8 drop-shadow-md text-white/90">
                    Discover our curated collection of luxury lighting and handcrafted decor to elevate your living space.
                </p>
                <Link
                    href="#"
                    className="bg-white text-black px-8 py-3.5 text-sm font-medium tracking-widest hover:bg-neutral-100 transition-all transform hover:scale-105"
                >
                    SHOP COLLECTION
                </Link>
            </div>
        </div>
    );
}
