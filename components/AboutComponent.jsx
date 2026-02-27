import Image from "next/image";
import Link from "next/link";

export default function AboutComponent() {
  return (
    <section className="container py-16">
      <div className="flex flex-col gap-2 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="tracking-widest text-gray-700">ABOUT</p>
          <h2 className="mt-2 text-3xl font-extrabold leading-tight text-gray-900 lg:text-5xl">
            Pouf-only sourcing, backed by real retail experience
          </h2>
        </div>

        <p className="tracking-wider text-gray-500">
          Morocco + California • Quality-first
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-2 place-items-center">
        {/* Image */}
        <div className="w-full">
          <Image
            src="/image/about-hero.jpg"
            width={1100}
            height={800}
            alt="PoufAlley — sourcing and quality control"
            className="w-full rounded-2xl object-cover"
            priority={false}
          />
        </div>

        {/* Copy */}
        <div className="w-full">
          <p className="text-gray-700 leading-relaxed">
            I’m Moroccan-born and California-based. From 2019 to 2024, I owned
            and operated <span className="font-semibold">Bayti Moroccan Home Goods</span> in
            Petaluma, where Moroccan poufs became the best-selling item year after year.
            That experience taught me what U.S. buyers actually need:{" "}
            <span className="font-semibold">
              odor-free leather, consistent stitching, correct sizing, and poufs that arrive ready to place.
            </span>
          </p>

          <p className="mt-4 text-gray-700 leading-relaxed">
            PoufAlley is a zero-inventory sourcing partner that connects hotels,
            designers, and retailers to vetted workshops in Morocco—while I coordinate
            production, quality control, and shipping logistics so you don’t gamble on
            inconsistent outcomes.
          </p>

          {/* Proof bullets */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <p className="text-sm font-semibold text-gray-900">Odor-free standard</p>
              <p className="mt-1 text-sm text-gray-600">
                Properly cured leather—no chemical/animal smell.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <p className="text-sm font-semibold text-gray-900">Pre-stuffed & firm</p>
              <p className="mt-1 text-sm text-gray-600">
                Consistent fill level and shape on arrival.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <p className="text-sm font-semibold text-gray-900">QC photo pack</p>
              <p className="mt-1 text-sm text-gray-600">
                Measurements, stitching, leather, fill—before shipment.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <p className="text-sm font-semibold text-gray-900">Morocco + U.S. bridge</p>
              <p className="mt-1 text-sm text-gray-600">
                Clear communication + on-the-ground coordination.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/how-it-works"
              className="inline-flex items-center justify-center px-6 py-3 text-sm text-gray-900 bg-white border border-gray-300 rounded-full shadow hover:bg-gray-100"
            >
              How it Works
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 text-sm text-white rounded-full shadow-lg bg-gray-950 hover:bg-gray-800 hover:ring-2 hover:ring-gray-950 ring-offset-2"
            >
              Request a Quote
            </Link>
          </div>

          <p className="mt-4 text-sm text-gray-600">
            Or email:{" "}
            <a className="font-medium underline" href="mailto:sales@poufalley.com">
              sales@poufalley.com
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}