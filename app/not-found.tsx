import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function NotFound() {
  return (
    <main>
      <Navbar />
      <section className="max-w-xl mx-auto px-6 py-32 text-center">
        <span className="text-6xl block mb-4">🧭</span>
        <h1 className="text-5xl font-display font-bold mb-4">404</h1>
        <p className="text-forest/70 mb-8">This page doesn't exist on-chain or off it.</p>
        <Link href="/" className="btn-primary inline-block">
          Back home
        </Link>
      </section>
    </main>
  );
}
