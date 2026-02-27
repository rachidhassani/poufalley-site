import Image from "next/image";
import Link from "next/link";
import { TbArrowUpRight } from "react-icons/tb";

export const metadata = {
  title: "About — Poof Alley",
  description:
    "Poof Alley is a Moroccan-born, California-based sourcing partner for premium Moroccan leather poufs — odor-free, pre-stuffed, hospitality-ready.",
};

export default function AboutPage() {
  return (
    <main className="bg-zinc-50">
      <section className="relative">
        <div className="relative h-[340px] lg:h-[520px]">
          <Image
            src="/image/about-hero.jpg"
            alt="About Poof Alley"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/35" />
          <div className="container relative py-24 lg:py-40">
            <p className="tracking-widest text-white/90">ABOUT</p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white lg:text-6xl">
              Your bridge between Morocco and the U.S.
            </h1>
          </div>
        </div>
      </section>

      <section className="container py-16">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-extrabold text-gray-900 lg:text-3xl">
              Hi — I’m Rachid.
            </h2>
            <p className="mt-4 text-gray-600">
              I’m originally from Fez, Morocco and I’m based in California. From
              2019 to 2024, I owned and operated Bayti Moroccan Home Goods in
              Petaluma. Over those years, Moroccan poufs became the best-selling
              item — because quality is everything when you ship across the world.
            </p>
            <p className="mt-4 text-gray-600">
              Poof Alley is the next chapter: a zero-inventory sourcing service
              that connects hotels, designers, and retailers with vetted Moroccan
              workshops — while I coordinate quality control and shipping so you
              don’t have to gamble on inconsistency.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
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
          </div>

          <div className="p-6 bg-white border border-gray-200 rounded-2xl shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900">
              What “quality control” means here
            </h3>
            <ul className="mt-4 space-y-2 text-gray-600">
              <li>• Odor-free leather confirmation (properly cured)</li>
              <li>• Consistent stitching (tight, even, no loose threads)</li>
              <li>• Correct measurements vs spec</li>
              <li>• Firm pre-stuffed fill (shape-ready on arrival)</li>
              <li>• QC photo pack before shipment</li>
            </ul>

            <div className="mt-6 p-4 bg-zinc-50 rounded-xl border border-gray-200">
              <p className="text-sm font-medium text-gray-900">Why pouf-only?</p>
              <p className="mt-1 text-sm text-gray-600">
                Specialization creates consistency. Staying pouf-focused lets us
                enforce standards and scale reliable production.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
