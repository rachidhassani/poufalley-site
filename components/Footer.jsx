import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-zinc-100">
      <div className="container lg:grid lg:grid-cols-2 py-14">
        {/* Left columns */}
        <div className="grid gap-4 pb-6 text-left lg:pb-0 lg:grid-cols-3">
          <div>
            <h2 className="pb-4 text-xl font-semibold">COMPANY</h2>
            <div className="flex flex-col">
              <Link className="py-1 hover:underline" href="/about">
                About
              </Link>
              <Link className="py-1 hover:underline" href="/how-it-works">
                How It Works
              </Link>
              <Link className="py-1 hover:underline" href="/portfolio">
                Portfolio
              </Link>
              <Link className="py-1 hover:underline" href="/contact">
                Contact
              </Link>
            </div>
          </div>

          <div>
            <h2 className="pb-4 text-xl font-semibold">SERVICES</h2>
            <div className="flex flex-col">
              <Link className="py-1 hover:underline" href="/how-it-works">
                Sourcing & Quotes
              </Link>
              <Link className="py-1 hover:underline" href="/how-it-works">
                Quality Control (QC Pack)
              </Link>
              <Link className="py-1 hover:underline" href="/how-it-works">
                Shipping Coordination
              </Link>
              <Link className="py-1 hover:underline" href="/contact">
                Request a Quote
              </Link>
            </div>
          </div>

          <div>
            <h2 className="pb-4 text-xl font-semibold">CONNECT</h2>
            <div className="flex flex-col">
              {/* Replace these with your real links when ready */}
              <a className="py-1 hover:underline" href="mailto:sales@poufalley.com">
                sales@poufalley.com
              </a>
              <a className="py-1 hover:underline" href="#" aria-label="Instagram">
                Instagram
              </a>
              <a className="py-1 hover:underline" href="#" aria-label="LinkedIn">
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="pt-6 text-center border-t-2 lg:pt-0 lg:text-left lg:border-0 lg:pl-20">
          <p className="pb-2 text-xl font-semibold">REQUEST PRICING</p>
          <p className="pb-4 text-gray-600">
            Email{" "}
            <a className="font-medium underline" href="mailto:sales@poufalley.com">
              sales@poufalley.com
            </a>{" "}
            with quantity, sizes, colors, deadline, and delivery ZIP.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 text-sm text-white rounded-full shadow-lg bg-gray-950 hover:bg-gray-800 hover:ring-2 hover:ring-gray-950 ring-offset-2"
            >
              Request a Quote
            </Link>
            <Link
              href="/how-it-works"
              className="inline-flex items-center justify-center px-6 py-3 text-sm text-gray-900 bg-white border border-gray-300 rounded-full shadow hover:bg-gray-100"
            >
              How it Works
            </Link>
          </div>

          <p className="pt-4 text-sm text-gray-500">
            Boutique Hotels • Interior Designers • Home Decor Retailers
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="py-10 bg-zinc-200">
        <div className="container text-center text-gray-500 lg:justify-between lg:flex">
          <div className="pb-4 lg:pb-0">
            <p>&copy; {new Date().getFullYear()} PoufAlley. All rights reserved.</p>
          </div>
          <div>
            <Link className="p-4 hover:underline" href="/privacy">
              Privacy
            </Link>
            <Link className="p-4 hover:underline" href="/terms">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}