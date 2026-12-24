import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function About() {
  return (
    <section className="relative overflow-hidden bg-[#F7F8F5] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Image composition */}
        <div className="relative mx-auto w-full max-w-[560px] lg:mx-0">
          <div className="absolute -left-5 -top-5 h-28 w-28 rounded-full border border-[#005638]/20" />

          <div className="relative aspect-[4/4.2] overflow-hidden rounded-xl bg-gray-200">
            <Image
              src="/images/about/bic-practical-learning.webp"
              alt="Practical learning and skills development at Baruten Innovation Centre"
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>

          {/* Decorative shape */}
          <div className="absolute -bottom-5 -right-4 -z-0 h-28 w-28 rounded-xl bg-[#E9A323] sm:-right-6" />

          {/* Image label */}
          <div className="absolute bottom-5 left-5 rounded-lg bg-white px-5 py-4 shadow-lg">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#B47A12]">
              Learning by doing
            </p>
            <p className="mt-1 text-sm font-bold text-[#003D29]">
              Skills. Creativity. Innovation.
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 lg:py-8">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-[2px] w-9 bg-[#E9A323]" />
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#005638]">
              Get to know us
            </p>
          </div>

          <h2 className="max-w-xl text-3xl font-bold leading-[1.15] tracking-tight text-[#003D29] sm:text-4xl lg:text-5xl">
            Creating pathways through
            <span className="block text-[#B47A12]">skills and innovation.</span>
          </h2>

          <p className="mt-7 text-base leading-8 text-gray-600">
            Baruten Innovation Centre focuses on practical skills development,
            technology, vocational training and entrepreneurship.
          </p>

          <p className="mt-5 text-base leading-8 text-gray-600">
            Through hands-on learning and creative thinking, the centre provides
            opportunities for individuals to develop useful skills, explore
            their potential and turn ideas into practical outcomes.
          </p>

          {/* Key values */}
          <div className="mt-9 grid grid-cols-1 gap-6 border-t border-[#DDE3DC] pt-7 sm:grid-cols-2">
            <div>
              <span className="text-sm font-bold text-[#E9A323]">01</span>
              <h3 className="mt-2 text-base font-bold text-[#003D29]">
                Practical Learning
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Learning through hands-on experience.
              </p>
            </div>

            <div>
              <span className="text-sm font-bold text-[#E9A323]">02</span>
              <h3 className="mt-2 text-base font-bold text-[#003D29]">
                Creative Thinking
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Encouraging ideas and problem-solving.
              </p>
            </div>
          </div>

          <Link
            href="/about"
            className="group mt-9 inline-flex items-center gap-3 rounded-md bg-[#005638] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#003D29]"
          >
            More about BIC
            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
