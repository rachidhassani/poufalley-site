import Image from "next/image";
import Link from "next/link";
import { TbArrowUpRight } from "react-icons/tb";

export const metadata = {
  title: "Portfolio — Poof Alley",
  description:
    "A selection of premium Moroccan leather poufs: odor-free, pre-stuffed, hospitality-ready.",
};

const items = [
  {
    title: 'Classic Square Pouf (24")',
    desc: "Premium leather • tight stitching • firm fill",
    src: "/image/pouf-1.jpg",
  },
  {
    title: 'Round Pouf (24")',
    desc: "Hospitality-ready • consistent shape",
    src: "/image/pouf-2.jpg",
  },
  {
    title: "Custom Colorway",
    desc: "Color matching & small-batch runs",
    src: "/image/pouf-3.jpg",
  },
];

export default function PortfolioPage() {
  return (
    <main className="bg-zinc-50">
      <section className="container py-16">
        <p className="tracking-widest text-gray-700">PORTFOLIO</p>
        <h1 className="mt-3 text-3xl font-extrabold text-gray-900 lg:text-5xl">
          Premium Moroccan poufs — made consistent
        </h1>
        <p className="mt-4 max-w-2xl text-gray-600">
          Replace these placeholders with your Bayti-era photos. Keep the grid —
          it’s built to sell the “pouf-only” authority.
        </p>

        <div className="grid gap-6 mt-10 md:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => (
            <div
              key={it.title}
              className="overflow-hidden bg-white border border-gray-200 rounded-2xl shadow-sm"
            >
              <div className="relative w-full aspect-square">
                <Image src={it.src} alt={it.title} fill className="object-cover" />
              </div>
              <div className="p-5">
                <h2 className="text-base font-semibold text-gray-900">
                  {it.title}
                </h2>
                <p className="mt-1 text-sm text-gray-600">{it.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center gap-3 mt-10 sm:flex-row sm:items-start">
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-3 text-white rounded-full shadow-lg bg-gray-950 hover:bg-gray-800 hover:ring-2 hover:ring-gray-950 ring-offset-2"
          >
            Request a Quote <TbArrowUpRight className="w-5 h-5 ml-2" />
          </Link>
          <Link
            href="/how-it-works"
            className="inline-flex items-center px-8 py-3 text-gray-900 bg-white border border-gray-300 rounded-full shadow hover:bg-gray-100"
          >
            How it Works <TbArrowUpRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>
    </main>
  );
}