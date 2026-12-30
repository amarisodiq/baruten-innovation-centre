import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const categories = [
  {
    number: "01",
    title: "Information & Communication Technology",
    description:
      "Develop digital skills in web development, graphic design, networking, cybersecurity and modern technology.",
    image: "/images/programmes/bic-information-technology.webp",
    alt: "Student working on a laptop during an information technology training session",
    href: "/programmes#information-communication-technology",
  },
  {
    number: "02",
    title: "Fashion, Beauty & Lifestyle",
    description:
      "Explore fashion design, tailoring, hairdressing, beauty care and creative lifestyle skills.",
    image: "/images/programmes/bic-fashion-design.webp",
    alt: "Student practising garment construction during fashion design training",
    href: "/programmes#fashion-beauty-lifestyle",
  },
  {
    number: "03",
    title: "Engineering & Technical Trades",
    description:
      "Build practical skills in welding, fabrication, automobile repair and building construction.",
    image: "/images/programmes/bic-welding-fabrication.webp",
    alt: "Trainee practising metal welding in a fabrication workshop",
    href: "/programmes#engineering-technical-trades",
  },
  {
    number: "04",
    title: "Agriculture & Agribusiness",
    description:
      "Learn crop production, livestock management and agricultural value chain practices.",
    image: "/images/programmes/bic-agriculture.webp",
    alt: "Agricultural training and crop production",
    href: "/programmes#agriculture-agribusiness",
  },
];

export default function Programmes() {
  return (
    <section className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-20 h-80 w-80 rounded-full bg-[#005638]/[0.035] blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-[#E9A323]" />
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#005638]">
                Explore what we offer
              </p>
            </div>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#003D29] sm:text-4xl lg:text-5xl">
              Practical Skills.
              <span className="block text-[#B47A12]">Real Opportunities.</span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-8 text-gray-600">
              Explore our training categories and discover opportunities to
              develop practical skills, unlock your potential and build a
              successful future.
            </p>
          </div>

          <Link
            href="/programmes"
            className="group inline-flex w-fit items-center gap-3 text-sm font-bold text-[#005638]"
          >
            Explore all programmes
            <span className="flex size-10 items-center justify-center rounded-full border border-[#005638]/20 transition-all duration-300 group-hover:border-[#005638] group-hover:bg-[#005638] group-hover:text-white">
              <ArrowUpRight size={18} />
            </span>
          </Link>
        </div>

        {/* Featured category cards */}
        <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <article key={category.number} className="group">
              <Link href={category.href} className="block">
                <div className="relative aspect-[4/4.5] overflow-hidden rounded-lg bg-gray-100">
                  <Image
                    src={category.image}
                    alt={category.alt}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#003D29] shadow-sm">
                    {category.number}
                  </span>

                  <span className="absolute bottom-4 right-4 flex size-11 items-center justify-center rounded-full bg-[#E9A323] text-[#003D29] transition-all duration-300 group-hover:rotate-45 group-hover:bg-white">
                    <ArrowUpRight size={19} />
                  </span>
                </div>

                <div className="pt-5">
                  <h3 className="text-xl font-bold leading-snug text-[#003D29] transition-colors group-hover:text-[#B47A12]">
                    {category.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {category.description}
                  </p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
