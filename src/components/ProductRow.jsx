import Image from "next/image";

export default function ProductRow() {
    return (
        <section className="py-20 px-6 max-w-7xl mx-auto">
            <div className="flex justify-between items-end mb-12">
                <div>
                    <h2 className="font-serif text-3xl text-neutral-900 mb-2">Best Sellers</h2>
                    <p className="text-neutral-500">Customer favorites that never go out of style.</p>
                </div>
                <button className="hidden md:block text-sm border-b border-black pb-0.5 hover:text-neutral-600 transition-colors">
                    VIEW ALL
                </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {[1, 2, 3, 4].map((item) => (
                    <div key={item} className="group cursor-pointer">
                        <div className="relative aspect-[3/4] bg-neutral-100 mb-4 overflow-hidden">
                            {/* Placeholder for product images - reusing category images for demo */}
                            <Image
                                src={item % 2 === 0 ? "/cat-lighting.png" : "/cat-decor.png"}
                                alt="Product"
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            {item === 1 && (
                                <span className="absolute top-4 left-4 bg-black text-white text-[10px] uppercase font-bold px-2 py-1 tracking-widest">
                                    New
                                </span>
                            )}
                        </div>
                        <h3 className="font-serif text-lg mb-1 group-hover:text-neutral-600 transition-colors">
                            Modern {item % 2 === 0 ? "Lamp" : "Vase"} Art
                        </h3>
                        <p className="text-sm text-neutral-500">₹ {(item * 1250) + 999}</p>
                    </div>
                ))}
            </div>
            <div className="mt-12 text-center md:hidden">
                <button className="text-sm border-b border-black pb-0.5">VIEW ALL</button>
            </div>
        </section>
    );
}
