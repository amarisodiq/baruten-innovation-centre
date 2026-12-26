import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Lightbulb,
  GraduationCap,
  Wrench,
  Users,
  Target,
  Award,
  Sparkles,
} from "lucide-react";

import ReactiveParticles from "@/components/ui/ReactiveParticles";

const reasons = [
  {
    number: "01",
    icon: Wrench,
    title: "Practical Learning",
    description:
      "Develop useful abilities through hands-on activities and practical learning experiences.",
  },
  {
    number: "02",
    icon: GraduationCap,
    title: "Vocational Skills",
    description:
      "Explore training opportunities across technology and different vocational fields.",
  },
  {
    number: "03",
    icon: Lightbulb,
    title: "Innovation & Creativity",
    description:
      "Encouraging creative thinking, curiosity and the exploration of new ideas.",
  },
  {
    number: "04",
    icon: Award,
    title: "Skills Development",
    description:
      "Build confidence and develop abilities that can support personal growth and new opportunities.",
  },
];

const teamAreas = ["Centre Leadership", "Management", "Instructors & Trainers"];

export default function AboutPage() {
  return (
    <main className="bg-white">
      {/* PAGE HERO */}
      <section className="relative isolate overflow-hidden bg-white">
        <div className="pointer-events-none absolute inset-0 z-0 opacity-70">
          <ReactiveParticles variant="light" />
        </div>
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:px-10 lg:py-28">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-[#E9A323]" />
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#005638]">
                About Baruten Innovation Centre
              </p>
            </div>

            <h1 className="max-w-xl text-4xl font-bold leading-[1.12] tracking-tight text-[#005638] sm:text-5xl lg:text-6xl">
              Empowering people through
              <span className="block text-[#B47A12]">
                skills and innovation.
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-[#59645D]">
              Discover who we are, the people behind our work and what makes
              Baruten Innovation Centre a place for learning, creativity and
              skills development.
            </p>

            <Link
              href="/programmes"
              className="group mt-9 inline-flex items-center gap-3 rounded-md bg-[#005638] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#003D29]"
            >
              Explore Our Programmes
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="relative">
            <div className="absolute -right-5 -top-5 h-28 w-28 rounded-full border border-white/20" />

            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src="/images/about/bic-about-hero.webp"
                alt="Instructor guiding students during a collaborative practical technology training session"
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

      {/* WHO ARE WE */}
      <section className="relative overflow-hidden bg-[#FFFBEF] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        {/* Decorative pattern */}
        <div className="pointer-events-none absolute -right-20 top-10 h-80 w-80 rounded-full bg-[#E9A323]/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image */}
          <div className="relative">
            <div className="absolute -left-5 -top-5 z-0 grid grid-cols-6 gap-2 opacity-60">
              {Array.from({ length: 24 }).map((_, index) => (
                <span key={index} className="size-3 rounded-sm bg-[#005638]" />
              ))}
            </div>

            <div className="relative z-10 aspect-[4/4.2] overflow-hidden rounded-xl border border-[#005638]/10">
              <Image
                src="/images/about/bic-who-we-are.webp"
                alt="Collaborating on a practical solar energy project during a workshop"
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-5 -right-5 z-0 h-28 w-28 rounded-full bg-[#E9A323]/30" />
          </div>

          {/* Content */}
          <div className="relative z-10 space-y-8">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#B47A12]">
                Who Are We?
              </p>

              <h2 className="text-3xl font-bold leading-tight text-[#003D29] sm:text-4xl">
                Building skills.
                <span className="block text-[#B47A12]">
                  Inspiring possibilities.
                </span>
              </h2>

              <p className="mt-5 text-base leading-8 text-[#59645D]">
                Baruten Innovation Centre focuses on practical skills
                development, technology, vocational training and
                entrepreneurship.
              </p>

              <p className="mt-4 text-base leading-8 text-[#59645D]">
                Through hands-on learning and creative thinking, the centre aims
                to provide opportunities for individuals to develop useful
                abilities, explore their potential and turn ideas into practical
                outcomes.
              </p>
            </div>

            <div className="border-t border-[#DDE3DC] pt-7">
              <div className="flex items-center gap-3">
                <Target className="text-[#005638]" size={24} />
                <h3 className="text-2xl font-bold text-[#003D29]">
                  Our Vision
                </h3>
              </div>

              <p className="mt-3 text-base leading-8 text-[#59645D]">
                To create opportunities through accessible practical learning,
                skills development and innovation.
              </p>
            </div>

            <div className="border-t border-[#DDE3DC] pt-7">
              <div className="flex items-center gap-3">
                <Sparkles className="text-[#B47A12]" size={24} />
                <h3 className="text-2xl font-bold text-[#003D29]">
                  Our Mission
                </h3>
              </div>

              <p className="mt-3 text-base leading-8 text-[#59645D]">
                To support individuals in developing useful skills through
                technology and vocational training.
              </p>
            </div>

            <div className="border-t border-[#DDE3DC] pt-7">
              <h3 className="text-2xl font-bold text-[#003D29]">Core Values</h3>

              <div className="mt-4 flex flex-wrap gap-3">
                {["Innovation", "Excellence", "Integrity"].map((value) => (
                  <span
                    key={value}
                    className="rounded-full border border-[#005638]/20 px-5 py-2 text-sm font-semibold text-[#005638]"
                  >
                    {value}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR TEAM */}
      <section className="bg-white px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <div className="mb-5 flex items-center justify-center gap-3">
              <span className="h-[2px] w-9 bg-[#E9A323]" />
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#005638]">
                The People Behind BIC
              </p>
              <span className="h-[2px] w-9 bg-[#E9A323]" />
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-[#003D29] sm:text-4xl lg:text-5xl">
              Our Team
            </h2>

            <p className="mt-5 text-base leading-8 text-gray-600">
              Meet the people who contribute to the activities, learning and
              development of Baruten Innovation Centre.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {teamAreas.map((area, index) => (
              <article
                key={area}
                className="group border-t border-[#DDE3DC] bg-[#F7F8F5] p-8 transition duration-300 hover:-translate-y-1 hover:border-[#005638] sm:p-10"
              >
                <span className="text-sm font-bold text-[#B47A12]">
                  0{index + 1}
                </span>

                <div className="mt-8 flex size-14 items-center justify-center rounded-full bg-[#005638]/10 text-[#005638] transition-colors group-hover:bg-[#005638] group-hover:text-white">
                  <Users size={25} />
                </div>

                <h3 className="mt-7 text-xl font-bold text-[#003D29]">
                  {area}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  Information about this team will be added soon.
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="bg-[#F7F8F5] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 grid gap-8 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#005638]">
                The BIC Difference
              </p>

              <h2 className="max-w-xl text-3xl font-bold leading-tight text-[#003D29] sm:text-4xl lg:text-5xl">
                Why Choose
                <span className="block text-[#B47A12]">
                  Baruten Innovation Centre?
                </span>
              </h2>
            </div>

            <p className="max-w-lg text-base leading-8 text-gray-600 lg:justify-self-end">
              Explore an approach to learning that brings together practical
              experience, vocational skills, creativity and innovation.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
            {reasons.map((reason) => {
              const Icon = reason.icon;

              return (
                <article
                  key={reason.number}
                  className="group grid grid-cols-[45px_1fr] gap-5 border-t border-[#DDE3DC] py-8 sm:grid-cols-[55px_1fr]"
                >
                  <span className="pt-2 text-sm font-bold text-[#B47A12]">
                    {reason.number}
                  </span>

                  <div>
                    <div className="flex items-center gap-3">
                      <Icon
                        size={22}
                        strokeWidth={1.7}
                        className="shrink-0 text-[#005638]"
                      />

                      <h3 className="text-xl font-bold text-[#003D29] transition-colors group-hover:text-[#B47A12]">
                        {reason.title}
                      </h3>
                    </div>

                    <p className="mt-4 max-w-md text-sm leading-7 text-gray-600">
                      {reason.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-white px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-xl bg-[#003D29] px-7 py-14 sm:px-12 lg:px-20 lg:py-16">
          <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-10 -top-10 size-52 rounded-full border border-[#E9A323]/20" />

          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E9A323]">
                Take the next step
              </p>

              <h2 className="mt-5 text-3xl font-bold text-white sm:text-4xl">
                Ready to develop your skills?
              </h2>

              <p className="mt-4 text-base leading-7 text-white/70">
                Explore our training programmes and discover opportunities to
                learn and grow.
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
