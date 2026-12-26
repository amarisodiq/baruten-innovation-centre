import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

import ReactiveParticles from "@/components/ui/ReactiveParticles";

const programmes = [
  {
    number: "01",
    title: "Information Technology",
    shortTitle: "ICT",
    slug: "information-technology",
    description:
      "Explore the world of technology and develop practical digital skills through learning and hands-on activities.",
    image: "/images/programmes/bic-information-technology.webp",
    imageAlt: "Information technology learning",
    highlights: [
      "Digital skills development",
      "Technology learning",
      "Practical activities",
    ],
  },
  {
    number: "02",
    title: "Tailoring and Fashion Design",
    shortTitle: "Fashion Design",
    slug: "tailoring-fashion-design",
    description:
      "Develop practical skills in clothing design, garment creation and the creative process behind fashion.",
    image: "/images/programmes/bic-fashion-design.webp",
    imageAlt: "Tailoring and fashion design training",
    highlights: [
      "Garment construction",
      "Fashion creativity",
      "Practical sewing skills",
    ],
  },
  {
    number: "03",
    title: "Welding and Fabrication",
    shortTitle: "Welding",
    slug: "welding-fabrication",
    description:
      "Explore practical metalworking skills through welding, fabrication techniques and hands-on learning.",
    image: "/images/programmes/bic-welding-fabrication.webp",
    imageAlt: "Welding and fabrication training",
    highlights: [
      "Welding techniques",
      "Metal fabrication",
      "Practical workshop learning",
    ],
  },
  {
    number: "04",
    title: "Hairstyles",
    shortTitle: "Hairstyles",
    slug: "hairstyles",
    description:
      "Develop creative hairstyling abilities through practical learning and the exploration of different styling techniques.",
    image: "/images/programmes/bic-hairstyling.webp",
    imageAlt: "Hairstyling practical training",
    highlights: [
      "Creative hairstyling",
      "Practical techniques",
      "Vocational skill development",
    ],
  },
];

export default function ProgrammesPage() {
  return (
    <main className="bg-white">
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-white">
        {/* Interactive particle background */}
        <div className="pointer-events-none absolute inset-0 z-0 opacity-70">
          <ReactiveParticles variant="light" />
        </div>

        {/* Decorative circles */}
        <div className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full border border-[#005638]/10" />
        <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full border border-[#E9A323]/20" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
          <div className="max-w-3xl">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-[#E9A323]" />
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#005638]">
                Learn. Create. Grow.
              </p>
            </div>

            <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-[#003D29] sm:text-5xl lg:text-7xl">
              Discover a skill.
              <span className="block text-[#B47A12]">Build your future.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-[#59645D] sm:text-lg">
              Explore the training programmes at Baruten Innovation Centre.
              Discover opportunities to develop practical skills, creativity and
              knowledge across technology and vocational fields.
            </p>

            <Link
              href="#our-programmes"
              className="group mt-9 inline-flex items-center gap-3 rounded-md bg-[#005638] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#003D29]"
            >
              Explore Programmes
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-[#FFFBEF] px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#B47A12]">
              What We Offer
            </p>

            <h2 className="max-w-xl text-3xl font-bold leading-tight text-[#003D29] sm:text-4xl lg:text-5xl">
              Practical learning for a world of opportunities.
            </h2>
          </div>

          <p className="max-w-xl text-base leading-8 text-[#59645D] lg:justify-self-end">
            Our programmes bring together technology and vocational skills. Each
            area provides an opportunity to explore a field, learn practical
            techniques and develop useful abilities.
          </p>
        </div>
      </section>

      {/* PROGRAMMES */}
      <section
        id="our-programmes"
        className="px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#005638]">
              Explore Our Areas of Learning
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-[#003D29] sm:text-4xl lg:text-5xl">
              Our Programmes
            </h2>
          </div>

          <div className="space-y-20 lg:space-y-28">
            {programmes.map((programme, index) => (
              <article
                key={programme.number}
                className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                  index % 2 !== 0 ? "lg:[&>div:first-child]:order-2" : ""
                }`}
              >
                <div className="relative">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#F7F8F5]">
                    <Image
                      src={programme.image}
                      alt={programme.imageAlt}
                      fill
                      sizes="(max-width: 1023px) 100vw, 50vw"
                      className="object-cover transition duration-700 hover:scale-105"
                    />
                  </div>

                  <span className="absolute -bottom-5 right-5 rounded-md bg-[#E9A323] px-6 py-4 text-2xl font-bold text-[#003D29]">
                    {programme.number}
                  </span>
                </div>

                <div className="py-4">
                  <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#B47A12]">
                    Programme {programme.number}
                  </p>

                  <h3 className="max-w-xl text-3xl font-bold leading-tight text-[#003D29] sm:text-4xl">
                    {programme.title}
                  </h3>

                  <p className="mt-6 max-w-xl text-base leading-8 text-gray-600">
                    {programme.description}
                  </p>

                  <div className="mt-7 space-y-4">
                    {programme.highlights.map((highlight) => (
                      <div
                        key={highlight}
                        className="flex items-center gap-3 text-sm font-medium text-[#46534B]"
                      >
                        <CheckCircle2
                          size={19}
                          className="shrink-0 text-[#005638]"
                        />
                        {highlight}
                      </div>
                    ))}
                  </div>

                  <div className="mt-9 flex flex-wrap items-center gap-6">
                    <Link
                      href={`/programmes/${programme.slug}`}
                      className="group inline-flex items-center gap-3 rounded-md bg-[#005638] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#003D29]"
                    >
                      View Programme
                      <ArrowUpRight
                        size={18}
                        className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                      />
                    </Link>

                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 border-b-2 border-[#E9A323] pb-2 text-sm font-bold text-[#003D29] transition hover:text-[#B47A12]"
                    >
                      Make an Enquiry
                      <ArrowUpRight size={18} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#F7F8F5] px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-xl bg-[#003D29] px-7 py-14 sm:px-12 lg:px-20 lg:py-16">
          <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-10 -top-10 size-52 rounded-full border border-[#E9A323]/20" />

          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E9A323]">
                Take the Next Step
              </p>

              <h2 className="mt-5 text-3xl font-bold text-white sm:text-4xl">
                Ready to start learning?
              </h2>

              <p className="mt-4 text-base leading-7 text-white/70">
                Get in touch with Baruten Innovation Centre to learn more about
                our programmes.
              </p>
            </div>

            <Link
              href="/contact"
              className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-md bg-[#E9A323] px-7 py-4 text-sm font-bold text-[#202923] transition hover:bg-[#F5BD48]"
            >
              Contact Us
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
