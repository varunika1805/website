import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CategoryGrid from "@/components/CategoryGrid";
import ProductRow from "@/components/ProductRow";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />

      <div className="py-12 bg-neutral-50 text-center">
        <p className="text-sm font-medium tracking-widest text-neutral-500 mb-2">WELCOME TO WHISPERING HOMES</p>
        <h2 className="font-serif text-2xl md:text-3xl text-neutral-900">Your One-Stop Home Decor And Lighting Online Store</h2>
      </div>

      <CategoryGrid />

      <ProductRow />

      {/* Newsletter / CTA Section */}
      <section className="bg-neutral-100 py-24 text-center px-4">
        <h2 className="font-serif text-3xl md:text-4xl mb-4">Join Our Community</h2>
        <p className="text-neutral-600 max-w-md mx-auto mb-8">
          Sign up for our newsletter to receive exclusive offers, design tips, and first access to new collections.
        </p>
        <div className="max-w-md mx-auto flex">
          <input
            type="email"
            placeholder="Email address"
            className="flex-1 bg-white border border-transparent focus:border-black px-4 py-3 outline-none transition-colors"
          />
          <button className="bg-black text-white px-8 py-3 text-xs font-bold tracking-widest hover:bg-neutral-800 transition-colors">
            SIGN UP
          </button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
