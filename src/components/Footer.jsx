import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-neutral-900 text-white pt-20 pb-10">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-1">
                        <h3 className="font-serif text-2xl font-bold mb-6 tracking-tight">WHISPERING HOMES</h3>
                        <p className="text-neutral-400 text-sm leading-relaxed mb-6">
                            Your destination for luxury home decor and lighting. We believe in consciously crafting homes that tell a story.
                        </p>
                        <div className="flex gap-4">
                            <Link href="#" className="text-neutral-400 hover:text-white transition-colors">
                                <Instagram className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-neutral-400 hover:text-white transition-colors">
                                <Facebook className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-neutral-400 hover:text-white transition-colors">
                                <Twitter className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-serif text-lg mb-6">Shop</h4>
                        <ul className="space-y-4 text-sm text-neutral-400">
                            <li><Link href="#" className="hover:text-white transition-colors">New Arrivals</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Lighting</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Decor</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Botanicals</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-serif text-lg mb-6">Support</h4>
                        <ul className="space-y-4 text-sm text-neutral-400">
                            <li><Link href="#" className="hover:text-white transition-colors">Contact Us</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">FAQs</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Shipping & Returns</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-serif text-lg mb-6">Newsletter</h4>
                        <p className="text-neutral-400 text-sm mb-4">
                            Subscribe to receive updates, access to exclusive deals, and more.
                        </p>
                        <form className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full bg-neutral-800 border-none px-4 py-2.5 text-sm text-white placeholder-neutral-500 focus:ring-1 focus:ring-white"
                            />
                            <button className="bg-white text-black px-4 py-2.5 text-xs font-bold tracking-widest hover:bg-neutral-200 transition-colors">
                                JOIN
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-neutral-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-neutral-500">
                    <p>&copy; {new Date().getFullYear()} Whispering Homes. All rights reserved.</p>
                    <div className="flex gap-4 mt-4 md:mt-0">
                        <Link href="#" className="hover:text-white">Terms</Link>
                        <Link href="#" className="hover:text-white">Privacy</Link>
                        <Link href="#" className="hover:text-white">Cookies</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
