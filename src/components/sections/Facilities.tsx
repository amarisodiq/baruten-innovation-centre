import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const facilities = [
  {
    number: "01",
    title: "ICT & Digital Learning",
    image: "/images/facilities/bic-ict-lab.webp",
    alt: "Students using desktop computers during a practical information technology training session",
  },
  {
    number: "02",
    title: "Fashion & Tailoring",
    image: "/images/facilities/bic-fashion-workshop.webp",
    alt: "Students learning sewing and garment construction together in a practical fashion and tailoring workshop",
  },
  {
    number: "03",
    title: "Welding & Fabrication",
    image: "/images/facilities/bic-welding-workshop.webp",
    alt: "Students practising metal welding and fabrication in a hands-on industrial training workshop",
  },
];

export default function Facilities() {
  return (
    <section className="relative overflow-hidden bg-[#F7F8F5] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-14 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-[#E9A323]" />
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#005638]">
                Learn by doing
              </p>
            </div>

            <h2 className="max-w-xl text-3xl font-bold leading-[1.15] tracking-tight text-[#003D29] sm:text-4xl lg:text-5xl">
              The right space to
              <span className="block text-[#B47A12]">develop your skills.</span>
            </h2>
          </div>

          <div className="lg:justify-self-end lg:max-w-md">
            <p className="text-base leading-8 text-gray-600">
              Explore the practical learning environments at Baruten Innovation
              Centre, where learners can develop their abilities through
              hands-on training.
            </p>

            <Link
              href="/facilities"
              className="group mt-6 inline-flex items-center gap-3 text-sm font-bold text-[#005638]"
            >
              Explore our facilities
              <span className="flex size-10 items-center justify-center rounded-full border border-[#005638]/20 transition-all duration-300 group-hover:bg-[#005638] group-hover:text-white">
                <ArrowUpRight size={18} />
              </span>
            </Link>
          </div>
        </div>

        {/* Photography layout */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.35fr_1fr]">
          {/* Featured image */}
          <article className="group">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-200 lg:aspect-auto lg:h-full lg:min-h-[540px]">
              <Image
                src={facilities[0].image}
                alt={facilities[0].alt}
                fill
                sizes="(max-width: 1023px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />

              <span className="absolute left-6 top-6 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-[#003D29]">
                {facilities[0].number}
              </span>

              <div className="absolute bottom-0 left-0 p-6 sm:p-8">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-white/75">
                  Training environment
                </span>

                <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                  {facilities[0].title}
                </h3>
              </div>
            </div>
          </article>

          {/* Supporting images */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {facilities.slice(1).map((facility) => (
              <article key={facility.title} className="group">
                <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-gray-200 lg:aspect-[16/8]">
                  <Image
                    src={facility.image}
                    alt={facility.alt}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 42vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                  <span className="absolute left-5 top-5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-[#003D29]">
                    {facility.number}
                  </span>

                  <div className="absolute bottom-0 left-0 p-5 sm:p-6">
                    <h3 className="text-xl font-bold text-white">
                      {facility.title}
                    </h3>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
