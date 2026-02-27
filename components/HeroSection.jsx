import Image from "next/image";
import Link from "next/link";
import { TbArrowUpRight } from "react-icons/tb";

export default function HeroSection() {
  return (
    <section className="relative bg-zinc-50">
      {/* Background image */}
      <div className="relative h-[520px] w-full lg:h-[560px]">
        <Image
          src="/image/backgroundproject.jpg"
          alt="Poof Alley — Moroccan pouf sourcing"
          fill
          priority
          className="object-cover"
        />
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-black/35" />
      </div>

      {/* Content */}
      <div className="container relative -mt-[420px] pb-12 lg:-mt-[460px]">
        <div className="max-w-2xl text-left">
          <p className="tracking-widest text-white/90">
            MOROCCAN POUF SOURCING FOR THE U.S.
          </p>

          <h1 className="mt-3 text-3xl font-extrabold leading-tight text-white lg:text-5xl">
            Odor-Free, Pre-Stuffed Moroccan Poufs — Done Right
          </h1>

          <p className="mt-4 max-w-xl text-white/85">
            Zero-inventory sourcing partner for boutique hotels, interior
            designers, and home decor retailers. Vetted workshops in Morocco,
            QC photo proof, and shipping coordination—so your poufs arrive
            consistent and ready to place.
            <span className="block mt-3 text-white/80">
              Moroccan-born, California-based. Former owner of Bayti Moroccan
              Home Goods (2019–2024).
            </span>
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 text-white rounded-full shadow-lg bg-gray-950/90 hover:bg-gray-950 hover:ring-2 hover:ring-gray-900 ring-offset-2"
            >
              Request Pricing & Availability{" "}
              <TbArrowUpRight className="w-5 h-5 ml-2" />
            </Link>

            <Link
              href="/how-it-works"
              className="inline-flex items-center justify-center px-8 py-3 text-gray-900 bg-white/95 border border-white/40 rounded-full shadow hover:bg-white"
            >
              How it Works <TbArrowUpRight className="w-5 h-5 ml-2" />
            </Link>
          </div>

          <p className="mt-5 text-xs text-white/75">
            Typical lead time: 2–4 weeks production + shipping (varies by quantity).
          </p>
        </div>
      </div>
    </section>
  );
}