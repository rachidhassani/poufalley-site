import Image from "next/image";
import Link from "next/link";
import Navigation from "./Navigation";

export default function Header() {
  return (
    <header className="sticky inset-x-0 top-0 z-10 bg-white/70 backdrop-blur-lg">
      <div className="container flex items-center justify-between py-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/brand/poufalley-logo-dark.png"
            alt="PoufAlley"
            width={190}
            height={42}
            priority
            className="h-[34px] w-auto md:h-[38px]"
          />
          {/* Optional small descriptor (remove if you want cleaner header) */}
          <span className="hidden text-xs font-medium text-gray-500 md:inline">
            Moroccan Pouf Sourcing
          </span>
        </Link>

        <Navigation />
      </div>
    </header>
  );
}