import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "01",
    category: "Student Projects",
    title: "Ideas brought to life",
    description:
      "A look at practical projects, creative work and ideas developed through learning and experimentation.",
    image: "/images/innovation/bic-student-projects.webp",
    alt: "Students collaborating on a robotics project during a practical learning session",
    featured: true,
  },
  {
    number: "02",
    category: "Technology",
    title: "Exploring digital possibilities",
    image: "/images/innovation/bic-technology-project.webp",
    alt: "Working on a 3D design project at a computer in a technology lab",
  },
  {
    number: "03",
    category: "Creative Skills",
    title: "Creativity in practice",
    image: "/images/innovation/bic-creative-work.webp",
    alt: "Student sketching fashion designs beside a mannequin during a creative workshop",
  },
];

export default function Innovation() {
  return (
    <section className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-[#E9A323]" />
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#005638]">
                Innovation & Creativity
              </p>
            </div>

            <h2 className="text-3xl font-bold leading-[1.15] tracking-tight text-[#003D29] sm:text-4xl lg:text-5xl">
              Turning ideas into
              <span className="block text-[#B47A12]">
                practical possibilities.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-gray-600">
              Innovation begins with curiosity, creativity and the willingness
              to explore new ideas. Discover the possibilities of practical
              learning at BIC.
            </p>
          </div>

          <Link
            href="/innovation"
            className="group inline-flex w-fit items-center gap-3 text-sm font-bold text-[#005638]"
          >
            Explore innovation
            <span className="flex size-10 items-center justify-center rounded-full border border-[#005638]/20 transition-all duration-300 group-hover:bg-[#005638] group-hover:text-white">
              <ArrowUpRight size={18} />
            </span>
          </Link>
        </div>

        {/* Project showcase */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.3fr_0.7fr]">
          {/* Featured project */}
          <article className="group">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-200 lg:aspect-auto lg:h-full lg:min-h-[540px]">
              <Image
                src={projects[0].image}
                alt={projects[0].alt}
                fill
                sizes="(max-width: 1023px) 100vw, 65vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

              <span className="absolute left-6 top-6 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#003D29]">
                {projects[0].number}
              </span>

              <div className="absolute bottom-0 left-0 max-w-xl p-6 sm:p-9">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-white/75">
                  {projects[0].category}
                </span>

                <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                  {projects[0].title}
                </h3>

                <p className="mt-3 max-w-md text-sm leading-7 text-white/80">
                  {projects[0].description}
                </p>
              </div>
            </div>
          </article>

          {/* Supporting projects */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {projects.slice(1).map((project) => (
              <article key={project.number} className="group">
                <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-gray-200 lg:aspect-[16/8]">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 35vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

                  <span className="absolute left-5 top-5 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#003D29]">
                    {project.number}
                  </span>

                  <div className="absolute bottom-0 left-0 p-5 sm:p-6">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-white/75">
                      {project.category}
                    </span>

                    <h3 className="mt-2 text-xl font-bold text-white">
                      {project.title}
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
