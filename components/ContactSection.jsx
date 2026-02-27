import Link from "next/link";
import { TbArrowUpRight } from "react-icons/tb";

export default function ContactSection() {
  return (
    <div className="bg-zinc-100">
      <div className="container items-center text-center border-b-2 lg:justify-between lg:flex py-14">
        <div className="py-4">
          <p className="text-2xl">Let’s</p>
          <h2 className="text-3xl font-medium lg:text-6xl">Request a Quote</h2>
          <p className="mt-3 text-sm text-gray-600">
            Share quantity, sizes, colors, deadline, and delivery ZIP. I’ll reply
            within 24–48 hours with next steps.
          </p>
        </div>

        <div className="flex flex-col items-center gap-2 lg:items-end">
          <Link
            className="inline-flex items-center gap-1 px-6 py-3 text-sm text-white rounded-full shadow-lg bg-gray-950 hover:bg-gray-800 hover:ring-2 hover:ring-gray-950 ring-offset-2"
            href="/contact"
          >
            REQUEST A QUOTE <TbArrowUpRight className="text-xl" />
          </Link>

          <a
            className="text-xs text-gray-600 hover:underline"
            href="mailto:sales@poufalley.com"
          >
            sales@poufalley.com
          </a>

          <p className="text-xs text-gray-500">
            Hotels • Designers • Retailers • Hospitality Buyers
          </p>
        </div>
      </div>
    </div>
  );
}