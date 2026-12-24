import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MoveRight } from "lucide-react";

import ReactiveParticles from "@/components/ui/ReactiveParticles";

const images = [
  {
    src: "/images/carousel/ict.webp",
    alt: "Students learning information technology",
    className: "left-0 top-0 h-[65%] w-[58%]",
  },
  {
    src: "/images/carousel/fashion.webp",
    alt: "Fashion design and tailoring training",
    className: "bottom-0 right-0 h-[58%] w-[55%]",
  },
  {
    src: "/images/carousel/welding.webp",
    alt: "Practical welding and fabrication training",
    className: "right-[5%] top-[5%] h-[35%] w-[38%]",
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#F7F8F5]">
      <div className="pointer-events-none absolute inset-0 z-0 opacity-70">
        <ReactiveParticles variant="light" />
      </div>
      <div className="relative z-10 mx-auto grid min-h-[680px] max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-10 lg:px-10 lg:py-24">
        {/* Left content */}
        <div className="relative z-10 max-w-2xl">
          <div className="mb-7 flex items-center gap-3">
            <span className="h-[2px] w-10 bg-[#E9A323]" />
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#005638]">
              Baruten Innovation Centre
            </p>
          </div>

          <h1 className="text-5xl font-extrabold leading-[1.08] tracking-[-0.045em] text-[#202923] sm:text-6xl lg:text-[68px]">
            Skills that
            <br />
            shape your
            <span className="block text-[#005638]">future.</span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-[#59645D] sm:text-lg">
            Discover practical training, develop valuable skills and turn your
            ideas into opportunities through technology and vocational
            education.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/register"
              className="group inline-flex items-center justify-center gap-3 rounded-md bg-[#005638] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#003D29]"
            >
              Apply for a Programme
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <Link
              href="/programmes"
              className="inline-flex items-center justify-center gap-3 rounded-md border border-[#D5DDD6] px-7 py-4 text-sm font-bold text-[#202923] transition hover:border-[#005638] hover:text-[#005638]"
            >
              Explore Programmes
              <MoveRight size={18} />
            </Link>
          </div>
        </div>

        {/* Right image composition */}
        <div className="relative mx-auto h-[420px] w-full max-w-[570px] sm:h-[520px]">
          <div className="absolute right-0 top-0 h-[88%] w-[88%] rounded-[2rem] bg-[#005638]" />

          {images.map((image) => (
            <div
              key={image.src}
              className={`absolute overflow-hidden rounded-2xl border-[6px] border-[#F7F8F5] shadow-xl ${image.className}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 80vw, 30vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          ))}

          <div className="absolute bottom-3 left-2 z-10 max-w-[190px] rounded-xl bg-white p-4 shadow-lg sm:bottom-5 sm:left-0">
            <p className="text-xs font-bold uppercase tracking-wider text-[#E9A323]">
              Learn & Create
            </p>
            <p className="mt-1 text-sm font-bold leading-5 text-[#202923]">
              Building skills for tomorrow.
            </p>
          </div>

          <div className="absolute -right-2 bottom-[18%] h-16 w-16 rounded-full border-[10px] border-[#E9A323] sm:-right-5 sm:h-20 sm:w-20" />
        </div>
      </div>
    </section>
  );
}
