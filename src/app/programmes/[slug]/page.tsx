import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Lightbulb } from "lucide-react";
import ReactiveParticles from "@/components/ui/ReactiveParticles";

const programmes = {
  "information-technology": {
    number: "01",
    title: "Information Technology",
    shortTitle: "ICT",
    description:
      "Explore the world of technology and develop practical digital skills through learning, creativity and hands-on activities.",
    image: "/images/programmes/ict.jpg",
    alt: "Information technology learning",
    introduction:
      "Technology continues to shape how people communicate, learn and work. This programme provides an opportunity to explore digital technology and develop useful computer skills.",
    highlights: [
      "Digital skills development",
      "Computer and technology learning",
      "Practical learning activities",
      "Technology exploration",
    ],
  },

  "tailoring-fashion-design": {
    number: "02",
    title: "Tailoring and Fashion Design",
    shortTitle: "Fashion Design",
    description:
      "Explore the creative world of fashion through garment creation, sewing and practical design activities.",
    image: "/images/programmes/fashion.jpg",
    alt: "Tailoring and fashion design training",
    introduction:
      "Fashion combines creativity, design and practical skills. This programme provides an opportunity to explore clothing design, sewing and garment creation.",
    highlights: [
      "Sewing and tailoring skills",
      "Garment creation",
      "Fashion and creative design",
      "Practical workshop activities",
    ],
  },

  "welding-fabrication": {
    number: "03",
    title: "Welding and Fabrication",
    shortTitle: "Welding",
    description:
      "Explore metalworking, welding and fabrication through practical learning and workshop activities.",
    image: "/images/programmes/welding.jpg",
    alt: "Welding and fabrication training",
    introduction:
      "Welding and fabrication involve practical skills used in metalworking and construction. This programme introduces learners to the field through practical exploration and workshop learning.",
    highlights: [
      "Welding techniques",
      "Metalworking and fabrication",
      "Workshop learning",
      "Practical skill development",
    ],
  },

  hairstyles: {
    number: "04",
    title: "Hairstyles",
    shortTitle: "Hairstyles",
    description:
      "Explore creative hairstyling and develop practical skills through different styling techniques and activities.",
    image: "/images/programmes/hairstyles.jpg",
    alt: "Hairstyling practical training",
    introduction:
      "Hairstyling combines creativity, technique and practical ability. This programme offers an opportunity to explore hairstyling and develop useful vocational skills.",
    highlights: [
      "Creative hairstyling",
      "Practical styling techniques",
      "Vocational skill development",
      "Creative expression",
    ],
  },
};

type ProgrammeSlug = keyof typeof programmes;

export function generateStaticParams() {
  return Object.keys(programmes).map((slug) => ({
    slug,
  }));
}

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProgrammeDetailPage({ params }: PageProps) {
  const { slug } = await params;

  if (!Object.hasOwn(programmes, slug)) {
    notFound();
  }

  const programme = programmes[slug as ProgrammeSlug];

  return (
    <main className="bg-white">
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#F7F8F5]">
        <div className="pointer-events-none absolute inset-0 z-0 opacity-70">
          <ReactiveParticles variant="light" />
        </div>

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:px-10 lg:py-28">
          <div>
            <Link
              href="/programmes"
              className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-[#005638] transition hover:text-[#B47A12]"
            >
              <ArrowLeft size={17} />
              All Programmes
            </Link>

            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-[#E9A323]" />
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#005638]">
                Programme {programme.number}
              </p>
            </div>

            <h1 className="max-w-2xl text-4xl font-bold leading-[1.12] tracking-tight text-[#003D29] sm:text-5xl lg:text-6xl">
              {programme.title}
              <span className="mt-3 block text-[#B47A12]">
                Learn. Practise. Grow.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#59645D]">
              {programme.description}
            </p>

            <Link
              href="/contact"
              className="group mt-9 inline-flex items-center gap-3 rounded-md bg-[#E9A323] px-7 py-4 text-sm font-bold text-[#202923] transition hover:bg-[#F5BD48]"
            >
              Make an Enquiry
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
                src={programme.image}
                alt={programme.alt}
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
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#B47A12]">
              About This Programme
            </p>

            <h2 className="max-w-xl text-3xl font-bold leading-tight text-[#003D29] sm:text-4xl lg:text-5xl">
              Develop skills through practical learning.
            </h2>
          </div>

          <p className="text-base leading-8 text-[#59645D]">
            {programme.introduction}
          </p>
        </div>
      </section>

      {/* LEARNING HIGHLIGHTS */}
      <section className="bg-white px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#005638]">
              Learning Highlights
            </p>

            <h2 className="text-3xl font-bold leading-tight text-[#003D29] sm:text-4xl lg:text-5xl">
              What you can explore.
            </h2>

            <p className="mt-6 max-w-lg text-base leading-8 text-[#59645D]">
              Explore different aspects of this field and discover opportunities
              to develop useful knowledge and practical skills.
            </p>
          </div>

          <div className="space-y-0">
            {programme.highlights.map((highlight, index) => (
              <div
                key={highlight}
                className="flex items-center gap-5 border-t border-[#DDE3DC] py-6"
              >
                <span className="text-sm font-bold text-[#B47A12]">
                  0{index + 1}
                </span>

                <div className="flex flex-1 items-center gap-3">
                  <CheckCircle2 size={20} className="shrink-0 text-[#005638]" />
                  <p className="text-base font-semibold text-[#003D29]">
                    {highlight}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRACTICAL LEARNING */}
      <section className="bg-[#F7F8F5] px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image
              src={programme.image}
              alt={programme.alt}
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div>
            <div className="mb-5 flex items-center gap-3">
              <Lightbulb size={23} className="text-[#005638]" />
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B47A12]">
                Learning & Development
              </p>
            </div>

            <h2 className="text-3xl font-bold leading-tight text-[#003D29] sm:text-4xl lg:text-5xl">
              Turn your interest into a useful skill.
            </h2>

            <p className="mt-6 text-base leading-8 text-[#59645D]">
              Discover your interests, explore new techniques and build
              confidence through learning and practical experiences.
            </p>

            <Link
              href="/contact"
              className="group mt-8 inline-flex items-center gap-3 border-b-2 border-[#E9A323] pb-2 text-sm font-bold text-[#003D29] transition hover:text-[#B47A12]"
            >
              Ask About This Programme
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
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
                Take the Next Step
              </p>

              <h2 className="mt-5 text-3xl font-bold text-white sm:text-4xl">
                Interested in {programme.shortTitle}?
              </h2>

              <p className="mt-4 text-base leading-7 text-white/70">
                Contact Baruten Innovation Centre to learn more about this
                programme.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-3 rounded-md bg-[#E9A323] px-7 py-4 text-sm font-bold text-[#202923] transition hover:bg-[#F5BD48]"
              >
                Make an Enquiry
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/programmes"
                className="inline-flex items-center justify-center gap-3 rounded-md border border-white/40 px-7 py-4 text-sm font-bold text-white transition hover:border-white hover:bg-white hover:text-[#003D29]"
              >
                All Programmes
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
