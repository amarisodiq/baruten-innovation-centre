import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About BIC", href: "/about" },
  { name: "Programmes", href: "/programmes" },
  { name: "Facilities", href: "/facilities" },
  { name: "Innovation", href: "/innovation" },
  { name: "News & Events", href: "/news" },
  { name: "Contact", href: "/contact" },
];

const programmes = [
  {
    name: "Information Technology",
    href: "/programmes/information-technology",
  },
  {
    name: "Tailoring & Fashion Design",
    href: "/programmes/tailoring-fashion-design",
  },
  { name: "Welding & Fabrication", href: "/programmes/welding-fabrication" },
  { name: "Hairstyles", href: "/programmes/hairstyles" },
];

export default function Footer() {
  return (
    <footer className="bg-[#003D29] text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        {/* Main footer */}
        <div className="grid grid-cols-1 gap-12 border-b border-white/15 pb-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_0.9fr] lg:gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block rounded bg-white p-2">
              <Image
                src="/images/bic-logo.png"
                alt="Baruten Innovation Centre"
                width={200}
                height={75}
                className="h-auto w-[175px] object-contain"
              />
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-white/65">
              Developing practical skills, nurturing innovation and creating
              opportunities through technology and vocational education.
            </p>

            <Link
              href="/about"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#E9A323]"
            >
              Discover BIC
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-white">
              Quick Links
            </h3>

            <ul className="mt-6 space-y-4">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/65 transition-colors hover:text-[#E9A323]"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programmes */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-white">
              Our Programmes
            </h3>

            <ul className="mt-6 space-y-4">
              {programmes.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm leading-6 text-white/65 transition-colors hover:text-[#E9A323]"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-white">
              Get in Touch
            </h3>

            <p className="mt-6 text-sm leading-7 text-white/65">
              Have questions about our programmes or activities?
            </p>

            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 rounded-md bg-[#E9A323] px-5 py-3 text-sm font-bold text-[#202923] transition hover:bg-[#F5BD48]"
            >
              Contact BIC
              <ArrowUpRight size={16} />
            </Link>

            {/* Add official email, phone and address here later */}
          </div>
        </div>

        {/* Bottom footer */}
        <div className="flex flex-col justify-between gap-5 pt-7 sm:flex-row sm:items-center">
          <p className="text-xs leading-6 text-white/50">
            © {new Date().getFullYear()} Baruten Innovation Centre. All rights
            reserved.
          </p>

          <Link
            href="/"
            className="text-xs text-white/50 transition hover:text-[#E9A323]"
          >
            Back to top ↑
          </Link>
        </div>
      </div>
    </footer>
  );
}
