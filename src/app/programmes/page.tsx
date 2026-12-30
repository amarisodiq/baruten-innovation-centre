import Link from "next/link";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Camera,
  CheckCircle2,
  HardHat,
  Monitor,
  Scissors,
  Sprout,
  Armchair,
} from "lucide-react";

import ReactiveParticles from "@/components/ui/ReactiveParticles";

const categories = [
  {
    number: "01",
    title: "Information & Communication Technology (ICT)",
    description:
      "Develop digital knowledge and practical technology skills for today's connected world.",
    icon: Monitor,
    programmes: [
      "Web Design and Development",
      "Graphic Design",
      "UI/UX Design",
      "Digital Marketing",
      "Computer Appreciation and Office Productivity",
      "Networking and Computer Maintenance",
      "Cybersecurity Fundamentals",
      "Phone Repair and Maintenance",
      "Technical Skills",
    ],
  },
  {
    number: "02",
    title: "Fashion, Beauty & Lifestyle",
    description:
      "Explore creative design, personal care and practical fashion skills.",
    icon: Scissors,
    programmes: [
      "Fashion Design and Tailoring",
      "Hairdressing and Styling",
      "Beauty and Cosmetology",
      "Monogramming",
    ],
  },
  {
    number: "03",
    title: "Engineering & Technical Trades",
    description:
      "Build practical technical abilities through engineering and vocational training.",
    icon: HardHat,
    programmes: [
      "Welding and Fabrication",
      "Automobile Repair",
      "Building and Construction",
    ],
  },
  {
    number: "04",
    title: "Agriculture & Agribusiness",
    description:
      "Explore agricultural production and opportunities across the agricultural value chain.",
    icon: Sprout,
    programmes: [
      "Crop Production",
      "Livestock Production",
      "Agriculture Value Chain Training",
    ],
  },
  {
    number: "05",
    title: "Creative Media & Photography",
    description:
      "Develop creative and technical skills in visual storytelling and media production.",
    icon: Camera,
    programmes: ["Photography", "Cinematography"],
  },
  {
    number: "06",
    title: "Furniture & Wood Technology",
    description:
      "Discover practical skills in furniture creation, woodworking and design.",
    icon: Armchair,
    programmes: ["Furniture Design", "Wood Technology"],
  },
  {
    number: "07",
    title: "Entrepreneurship & Business Development",
    description:
      "Build business knowledge and explore the skills needed to develop business ideas.",
    icon: BriefcaseBusiness,
    programmes: ["Entrepreneurship", "Business Development"],
  },
];

const programmeSlugs: Record<string, string> = {
  "Web Design and Development": "web-design-and-development",
  "Graphic Design": "graphic-design",
  "UI/UX Design": "ui-ux-design",
  "Digital Marketing": "digital-marketing",
  "Computer Appreciation and Office Productivity":
    "computer-appreciation-and-office-productivity",
  "Networking and Computer Maintenance": "networking-and-computer-maintenance",
  "Cybersecurity Fundamentals": "cybersecurity-fundamentals",
  "Phone Repair and Maintenance": "phone-repair-and-maintenance",
  "Technical Skills": "technical-skills",
  "Fashion Design and Tailoring": "fashion-design-and-tailoring",
  "Hairdressing and Styling": "hairdressing-and-styling",
  "Beauty and Cosmetology": "beauty-and-cosmetology",
  Monogramming: "monogramming",
  "Welding and Fabrication": "welding-and-fabrication",
  "Automobile Repair": "automobile-repair",
  "Building and Construction": "building-and-construction",
  "Crop Production": "crop-production",
  "Livestock Production": "livestock-production",
  "Agriculture Value Chain Training": "agriculture-value-chain-training",
  Photography: "photography",
  Cinematography: "cinematography",
  "Furniture Design": "furniture-design",
  "Wood Technology": "wood-technology",
  Entrepreneurship: "entrepreneurship",
  "Business Development": "business-development",
};

export default function ProgrammesPage() {
  return (
    <main className="bg-white">
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-white">
        <div className="pointer-events-none absolute inset-0 z-0 opacity-70">
          <ReactiveParticles variant="light" />
        </div>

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
              Explore the diverse training opportunities at Baruten Innovation
              Centre. From technology and engineering to agriculture, fashion
              and entrepreneurship, discover a field where you can develop
              practical skills and grow.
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
            Our training programmes cover a wide range of technology,
            vocational, creative and business fields. Explore our areas of
            learning and discover opportunities to develop useful skills.
          </p>
        </div>
      </section>

      {/* PROGRAMME CATEGORIES */}
      <section
        id="our-programmes"
        className="scroll-mt-20 px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-2xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#005638]">
              Explore Our Areas of Learning
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-[#003D29] sm:text-4xl lg:text-5xl">
              Our Programmes
            </h2>

            <p className="mt-5 text-base leading-8 text-gray-600">
              Discover our seven training categories and the different skills
              available within each area.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <article
                  key={category.number}
                  className="group flex h-full flex-col rounded-xl border border-[#E3E9E3] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#005638]/30 hover:shadow-xl sm:p-8"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex size-14 items-center justify-center rounded-xl bg-[#005638]/[0.07] text-[#005638] transition-colors group-hover:bg-[#005638] group-hover:text-white">
                      <Icon size={27} strokeWidth={1.7} />
                    </div>

                    <span className="text-sm font-bold tracking-wider text-[#B47A12]">
                      {category.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-bold leading-snug text-[#003D29] sm:text-2xl">
                    {category.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-600">
                    {category.description}
                  </p>

                  <div className="my-6 h-px bg-[#E3E9E3]" />

                  <p className="mb-4 text-xs font-bold uppercase tracking-[0.15em] text-[#005638]">
                    Training Areas
                  </p>

                  <ul className="space-y-3">
                    {category.programmes.map((programme) => (
                      <li key={programme}>
                        <Link
                          href={`/programmes/${programmeSlugs[programme]}`}
                          className="group/link flex items-start gap-3 text-sm leading-6 text-[#46534B] transition-colors hover:text-[#005638]"
                        >
                          <CheckCircle2
                            size={17}
                            className="mt-1 shrink-0 text-[#B47A12]"
                          />

                          <span className="border-b border-transparent transition-colors group-hover/link:border-[#E9A323]">
                            {programme}
                          </span>

                          <ArrowUpRight
                            size={15}
                            className="mt-1 shrink-0 opacity-0 transition group-hover/link:translate-x-1 group-hover/link:-translate-y-1 group-hover/link:opacity-100"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/register"
                    className="mt-7 inline-flex items-center gap-2 border-t border-[#E3E9E3] pt-6 text-sm font-bold text-[#005638] transition-colors hover:text-[#B47A12]"
                  >
                    Apply for Training
                    <ArrowUpRight size={17} />
                  </Link>
                </article>
              );
            })}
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
                Explore the training opportunities at Baruten Innovation Centre
                and take the next step towards building your future.
              </p>
            </div>

            <Link
              href="/register"
              className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-md bg-[#E9A323] px-7 py-4 text-sm font-bold text-[#202923] transition hover:bg-[#F5BD48]"
            >
              Apply for Training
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
