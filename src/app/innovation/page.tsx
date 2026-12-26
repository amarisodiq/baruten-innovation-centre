import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Lightbulb,
  Wrench,
  Rocket,
  Sparkles,
} from "lucide-react";
import ReactiveParticles from "@/components/ui/ReactiveParticles";

const innovationAreas = [
  {
    number: "01",
    title: "Creative Thinking",
    description:
      "Encouraging curiosity, fresh perspectives and the exploration of new ideas.",
    icon: Lightbulb,
  },
  {
    number: "02",
    title: "Practical Problem-Solving",
    description:
      "Exploring practical ways to approach challenges and develop useful solutions.",
    icon: Wrench,
  },
  {
    number: "03",
    title: "Ideas into Possibilities",
    description:
      "Creating room for people to explore ideas and discover what they can achieve.",
    icon: Rocket,
  },
];

export default function InnovationPage() {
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
                Innovation at BIC
              </p>
            </div>

            <h1 className="max-w-2xl text-4xl font-bold leading-[1.12] tracking-tight text-[#003D29] sm:text-5xl lg:text-6xl">
              Ideas that inspire.
              <span className="block text-[#B47A12]">
                Innovation that creates possibilities.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#59645D]">
              A space for creativity, practical thinking and exploring new
              ideas. At Baruten Innovation Centre, we believe learning goes
              beyond acquiring skills. It also involves discovering new ways to
              think, create and solve problems.
            </p>

            <Link
              href="#explore-innovation"
              className="group mt-9 inline-flex items-center gap-3 rounded-md bg-[#E9A323] px-7 py-4 text-sm font-bold text-[#202923] transition hover:bg-[#F5BD48]"
            >
              Explore Innovation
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
                src="/images/innovation/bic-student-projects.webp"
                alt="Practical innovation and creative learning"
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
              Our Approach
            </p>

            <h2 className="max-w-xl text-3xl font-bold leading-tight text-[#003D29] sm:text-4xl lg:text-5xl">
              Turning curiosity into creativity.
            </h2>
          </div>

          <div className="max-w-xl lg:justify-self-end">
            <p className="text-base leading-8 text-[#59645D]">
              Innovation begins with the willingness to explore, experiment and
              think differently. We want to encourage an environment where
              people can develop ideas, learn through practical experiences and
              explore possibilities.
            </p>
          </div>
        </div>
      </section>

      {/* INNOVATION AREAS */}
      <section
        id="explore-innovation"
        className="bg-white px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-2xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#005638]">
              What Drives Innovation
            </p>

            <h2 className="text-3xl font-bold leading-tight text-[#003D29] sm:text-4xl lg:text-5xl">
              Creating room for new possibilities.
            </h2>
          </div>

          <div className="grid gap-0 md:grid-cols-3">
            {innovationAreas.map((area) => {
              const Icon = area.icon;

              return (
                <article
                  key={area.number}
                  className="group border-t border-[#DDE3DC] px-2 py-9 transition hover:bg-[#F7F8F5] sm:px-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-[#B47A12]">
                      {area.number}
                    </span>

                    <Icon
                      size={25}
                      strokeWidth={1.6}
                      className="text-[#005638] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </div>

                  <h3 className="mt-10 text-xl font-bold text-[#003D29]">
                    {area.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#59645D]">
                    {area.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED PROJECT */}
      <section className="bg-[#F7F8F5] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src="/images/innovation/bic-technology-project.webp"
                alt="Technology and practical innovation"
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover transition duration-700 hover:scale-105"
              />
            </div>

            <div className="absolute -bottom-5 -right-5 h-24 w-24 rounded-full bg-[#E9A323]/30" />
          </div>

          <div className="relative z-10">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#B47A12]">
              Technology & Creativity
            </p>

            <h2 className="text-3xl font-bold leading-tight text-[#003D29] sm:text-4xl lg:text-5xl">
              Explore. Experiment. Create.
            </h2>

            <p className="mt-6 text-base leading-8 text-[#59645D]">
              Technology and creativity open doors to new ways of learning and
              solving problems. Through exploration and practical activities,
              individuals can discover how ideas can become meaningful
              solutions.
            </p>

            <div className="mt-8 flex items-center gap-3 text-[#005638]">
              <Sparkles size={22} />
              <span className="text-sm font-semibold">
                Creativity starts with an idea.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* PRACTICAL LEARNING */}
      <section className="bg-white px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="lg:order-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src="/images/innovation/bic-creative-work.webp"
                alt="Creative practical learning and project development"
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover transition duration-700 hover:scale-105"
              />
            </div>
          </div>

          <div className="lg:order-1">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#005638]">
              Learning Through Experience
            </p>

            <h2 className="text-3xl font-bold leading-tight text-[#003D29] sm:text-4xl lg:text-5xl">
              Make ideas come alive.
            </h2>

            <p className="mt-6 text-base leading-8 text-[#59645D]">
              Practical experiences create opportunities to test ideas,
              understand challenges and develop confidence. We encourage
              learning that connects knowledge with real activities.
            </p>

            <Link
              href="/programmes"
              className="group mt-8 inline-flex items-center gap-3 border-b-2 border-[#E9A323] pb-2 text-sm font-bold text-[#003D29] transition hover:text-[#B47A12]"
            >
              Explore Our Programmes
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#FFFBEF] px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-xl bg-[#003D29] px-7 py-14 sm:px-12 lg:px-20 lg:py-16">
          <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-10 -top-10 size-52 rounded-full border border-[#E9A323]/20" />

          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E9A323]">
                Build With Us
              </p>

              <h2 className="mt-5 text-3xl font-bold text-white sm:text-4xl">
                Let's Build Opportunities Together.
              </h2>

              <p className="mt-4 text-base leading-7 text-white/70">
                Explore our programmes or partner with Baruten Innovation Centre
                to support skills development, creativity and innovation.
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
