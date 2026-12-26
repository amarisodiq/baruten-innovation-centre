import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Monitor, Scissors, Wrench, Users } from "lucide-react";
import ReactiveParticles from "@/components/ui/ReactiveParticles";

const facilities = [
  {
    number: "01",
    title: "ICT Learning Space",
    description:
      "A space for technology learning, digital exploration and the development of practical computer skills.",
    image: "/images/facilities/bic-ict-lab.webp",
    alt: "Information technology learning space",
    icon: Monitor,
  },
  {
    number: "02",
    title: "Fashion and Tailoring Workshop",
    description:
      "A practical learning environment for exploring sewing, garment creation and fashion design.",
    image: "/images/facilities/bic-fashion-workshop.webp",
    alt: "Fashion design and tailoring workshop",
    icon: Scissors,
  },
  {
    number: "03",
    title: "Welding and Fabrication Workshop",
    description:
      "A workshop environment for practical learning in welding, metalwork and fabrication.",
    image: "/images/facilities/bic-welding-workshop.webp",
    alt: "Welding and fabrication workshop",
    icon: Wrench,
  },
];

const learningFeatures = [
  "Spaces for practical learning",
  "Opportunities to develop vocational skills",
  "Environments for creativity and exploration",
  "Learning through practical activities",
];

export default function FacilitiesPage() {
  return (
    <main className="bg-white">
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#F7F8F5]">
        <div className="pointer-events-none absolute inset-0 z-0 opacity-70">
          <ReactiveParticles variant="light" />
        </div>

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:px-10 lg:py-28">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-[#E9A323]" />
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#005638]">
                Our Facilities
              </p>
            </div>

            <h1 className="max-w-2xl text-4xl font-bold leading-[1.12] tracking-tight text-[#003D29] sm:text-5xl lg:text-6xl">
              Spaces designed for
              <span className="block text-[#B47A12]">learning and growth.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#59645D]">
              Explore the learning and workshop environments at Baruten
              Innovation Centre, where individuals can develop practical
              abilities, explore ideas and build useful skills.
            </p>

            <Link
              href="#our-facilities"
              className="group mt-9 inline-flex items-center gap-3 rounded-md bg-[#E9A323] px-7 py-4 text-sm font-bold text-[#202923] transition hover:bg-[#F5BD48]"
            >
              Explore Our Facilities
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="relative">
            <div className="absolute -right-5 -top-5 h-28 w-28 rounded-full border border-[#005638]/20" />

            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src="/images/facilities/bic-training-overview.webp"
                alt="Collage showing students participating in ICT training, welding and fabrication, fashion design, hairdressing and practical electronics projects at Baruten Innovation Centre"
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-5 -left-5 h-20 w-20 rounded-xl bg-[#E9A323]" />
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-[#FFFBEF] px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#B47A12]">
              Learning Environment
            </p>

            <h2 className="max-w-xl text-3xl font-bold leading-tight text-[#003D29] sm:text-4xl lg:text-5xl">
              The right environment makes a difference.
            </h2>
          </div>

          <p className="max-w-xl text-base leading-8 text-[#59645D] lg:justify-self-end">
            Learning becomes more meaningful when people have spaces where they
            can explore, practise and develop their abilities. Our facilities
            support different areas of technology and vocational learning.
          </p>
        </div>
      </section>

      {/* FACILITIES */}
      <section
        id="our-facilities"
        className="bg-white px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#005638]">
              Explore Our Spaces
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-[#003D29] sm:text-4xl lg:text-5xl">
              Our Facilities
            </h2>
          </div>

          <div className="space-y-20 lg:space-y-28">
            {facilities.map((facility, index) => {
              const Icon = facility.icon;

              return (
                <article
                  key={facility.number}
                  className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                    index % 2 !== 0 ? "lg:[&>div:first-child]:order-2" : ""
                  }`}
                >
                  <div className="relative">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#F7F8F5]">
                      <Image
                        src={facility.image}
                        alt={facility.alt}
                        fill
                        sizes="(max-width: 1023px) 100vw, 50vw"
                        className="object-cover transition duration-700 hover:scale-105"
                      />
                    </div>

                    <span className="absolute -bottom-5 right-5 rounded-md bg-[#E9A323] px-6 py-4 text-2xl font-bold text-[#003D29]">
                      {facility.number}
                    </span>
                  </div>

                  <div className="py-4">
                    <div className="mb-5 flex items-center gap-3">
                      <Icon size={23} className="text-[#005638]" />
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B47A12]">
                        BIC Learning Space
                      </p>
                    </div>

                    <h3 className="max-w-xl text-3xl font-bold leading-tight text-[#003D29] sm:text-4xl">
                      {facility.title}
                    </h3>

                    <p className="mt-6 max-w-xl text-base leading-8 text-[#59645D]">
                      {facility.description}
                    </p>

                    <div className="mt-8 h-[2px] w-16 bg-[#E9A323]" />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* LEARNING ENVIRONMENT */}
      <section className="bg-[#F7F8F5] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src="/images/facilities/bic-hairdressing-workshop.webp"
                alt="Student practising hair braiding on a client during practical hairdressing training"
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-5 -right-5 h-24 w-24 rounded-full bg-[#E9A323]/30" />
          </div>

          <div className="relative z-10">
            <div className="mb-5 flex items-center gap-3">
              <Users size={23} className="text-[#005638]" />
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B47A12]">
                Our Learning Environment
              </p>
            </div>

            <h2 className="text-3xl font-bold leading-tight text-[#003D29] sm:text-4xl lg:text-5xl">
              A place to learn by doing.
            </h2>

            <p className="mt-6 text-base leading-8 text-[#59645D]">
              Our learning approach encourages participation, practical
              activities and the development of useful abilities across
              different fields.
            </p>

            <div className="mt-8 space-y-4">
              {learningFeatures.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <span className="size-2 shrink-0 rounded-full bg-[#E9A323]" />
                  <p className="text-sm font-medium text-[#46534B]">
                    {feature}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-xl bg-[#003D29] px-7 py-14 sm:px-12 lg:px-20 lg:py-16">
          <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-10 -top-10 size-52 rounded-full border border-[#E9A323]/20" />

          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E9A323]">
                Start Your Journey
              </p>

              <h2 className="mt-5 text-3xl font-bold text-white sm:text-4xl">
                Discover what you can achieve.
              </h2>

              <p className="mt-4 text-base leading-7 text-white/70">
                Explore our programmes and discover opportunities to develop
                your skills at Baruten Innovation Centre.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="/programmes"
                className="group inline-flex items-center justify-center gap-3 rounded-md bg-[#E9A323] px-7 py-4 text-sm font-bold text-[#202923] transition hover:bg-[#F5BD48]"
              >
                Explore Programmes
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/contact?subject=Partnership"
                className="inline-flex items-center justify-center gap-3 rounded-md border border-white/40 px-7 py-4 text-sm font-bold text-white transition hover:border-white hover:bg-white hover:text-[#003D29]"
              >
                Partner With Us
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
