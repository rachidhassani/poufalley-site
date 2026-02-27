import Link from "next/link";
import { TbArrowUpRight } from "react-icons/tb";

export const metadata = {
  title: "How It Works — Poof Alley",
  description:
    "How Poof Alley sources, quality-controls, and coordinates shipping for odor-free, pre-stuffed Moroccan poufs.",
};

export default function HowItWorksPage() {
  const steps = [
    {
      title: "1) Share your specs",
      body: "Quantity, size, colors, timeline, and delivery ZIP. If it’s your first order, we’ll recommend a sample.",
    },
    {
      title: "2) Quote from vetted workshops",
      body: "I confirm capacity, materials, lead time, and packaging requirements with trusted workshops in Morocco.",
    },
    {
      title: "3) Production coordination",
      body: "I translate your specs into production-ready instructions and keep you updated on progress.",
    },
    {
      title: "4) Quality control (photo proof)",
      body: "You receive a QC photo pack: measurements, stitching, leather, fill level, and odor confirmation before shipment.",
    },
    {
      title: "5) Shipping coordination",
      body: "I coordinate shipping options and tracking updates so delivery is predictable and documented.",
    },
  ];

  return (
    <main className="bg-zinc-50">
      <section className="container py-16">
        <p className="tracking-widest text-gray-700">HOW IT WORKS</p>
        <h1 className="mt-3 text-3xl font-extrabold text-gray-900 lg:text-5xl">
          A simple process — built for reliability
        </h1>
        <p className="mt-4 max-w-2xl text-gray-600">
          Poof Alley is a zero-inventory sourcing partner for premium Moroccan
          leather poufs. You get consistent quality, clear communication, and QC
          proof before anything ships.
        </p>

        <div className="grid gap-5 mt-10 lg:grid-cols-2">
          {steps.map((s) => (
            <div
              key={s.title}
              className="p-6 bg-white border border-gray-200 rounded-2xl shadow-sm"
            >
              <h2 className="text-lg font-semibold text-gray-900">{s.title}</h2>
              <p className="mt-2 text-gray-600">{s.body}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center gap-3 mt-10 sm:flex-row sm:items-start">
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-3 text-white rounded-full shadow-lg bg-gray-950 hover:bg-gray-800 hover:ring-2 hover:ring-gray-950 ring-offset-2"
          >
            Request Pricing & Availability{" "}
            <TbArrowUpRight className="w-5 h-5 ml-2" />
          </Link>
          <Link
            href="/portfolio"
            className="inline-flex items-center px-8 py-3 text-gray-900 bg-white border border-gray-300 rounded-full shadow hover:bg-gray-100"
          >
            View Portfolio <TbArrowUpRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>
    </main>
  );
}