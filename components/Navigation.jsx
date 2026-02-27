"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { TbArrowUpRight } from "react-icons/tb";

const nav = [
  { href: "/", label: "HOME" },
  { href: "/how-it-works", label: "HOW IT WORKS" },
  { href: "/portfolio", label: "PORTFOLIO" },
  { href: "/about", label: "ABOUT" },
];

export default function Navigation() {
  const pathname = usePathname();
  const [isOpen, setOpen] = useState(false);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  };

  const close = () => setOpen(false);

  return (
    <>
      <button
        className="block lg:hidden"
        onClick={() => setOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        <svg
          className={`fill-current h-4 w-4 ${isOpen ? "hidden" : "block"}`}
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z" />
        </svg>

        <svg
          className={`fill-current h-4 w-4 ${isOpen ? "block" : "hidden"}`}
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M10 8.586L2.929 1.515 1.515 2.929 8.586 10l-7.071 7.071 1.414 1.414L10 11.414l7.071 7.071 1.414-1.414L11.414 10l7.071-7.071-1.414-1.414L10 8.586z" />
        </svg>
      </button>

      <nav
        className={`lg:flex gap-x-6 transform transition ${
          isOpen
            ? "flex flex-col px-8 py-12 z-50 gap-y-6 absolute inset-y-0 bg-white right-0 translate-x-0 w-72"
            : "hidden max-md:translate-x-full"
        }`}
      >
        {nav.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            onClick={close}
            className={`text-sm tracking-wide ${
              isActive(href)
                ? "text-black font-semibold"
                : "text-gray-700 hover:text-black"
            }`}
          >
            {label}
          </Link>
        ))}

        <Link
          href="/contact"
          onClick={close}
          className="mt-4 inline-flex items-center px-5 py-3 font-medium text-gray-800 bg-white border border-gray-600 rounded-full shadow hover:bg-gray-100 lg:hidden"
        >
          Request a Quote <TbArrowUpRight className="w-5 h-5 ml-2" />
        </Link>
      </nav>

      <div
        className={`${isOpen ? "fixed inset-0 z-30 bg-black bg-opacity-50" : "hidden"}`}
        onClick={close}
      />

      <Link
        href="/contact"
        className="items-center hidden px-5 py-2 font-medium text-gray-800 bg-white border border-gray-600 rounded-full shadow lg:inline-flex hover:bg-gray-100"
      >
        Request a Quote <TbArrowUpRight className="w-5 h-5 ml-2" />
      </Link>
    </>
  );
}
