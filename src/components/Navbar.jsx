import Link from "next/link";
import { Search, ShoppingBag, User } from "lucide-react";

export default function Navbar() {
    return (
        <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-neutral-100">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="flex h-20 items-center justify-between">
                    <div className="flex-1 flex justify-start">
                        <button className="p-2 text-neutral-600 hover:text-black md:hidden">
                            <span className="sr-only">Open menu</span>
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                            </svg>
                        </button>
                        <div className="hidden md:flex gap-8 items-center text-sm font-medium tracking-wide text-neutral-600">
                            <Link href="#" className="hover:text-black transition-colors">NEW ARRIVALS</Link>
                            <Link href="#" className="hover:text-black transition-colors">LIGHTING</Link>
                            <Link href="#" className="hover:text-black transition-colors">DECOR</Link>
                        </div>
                    </div>

                    <div className="flex-shrink-0 flex items-center justify-center">
                        <Link href="/" className="font-serif text-2xl font-bold tracking-tight text-neutral-900">
                            WHISPERING HOMES
                        </Link>
                    </div>

                    <div className="flex-1 flex justify-end gap-6 items-center">
                        <button className="text-neutral-600 hover:text-black transition-colors">
                            <Search className="h-5 w-5" />
                            <span className="sr-only">Search</span>
                        </button>
                        <Link href="#" className="text-neutral-600 hover:text-black transition-colors hidden sm:block">
                            <User className="h-5 w-5" />
                            <span className="sr-only">Account</span>
                        </Link>
                        <Link href="#" className="text-neutral-600 hover:text-black transition-colors relative">
                            <ShoppingBag className="h-5 w-5" />
                            <span className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full bg-black text-[10px] text-white flex items-center justify-center">
                                0
                            </span>
                            <span className="sr-only">Cart</span>
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
