import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";

const news = [
  {
    category: "News",
    date: "Latest update",
    title: "Updates from Baruten Innovation Centre",
    description:
      "Discover announcements, activities and developments from the centre.",
    image: "/images/news/bic-community-workshop.webp",
    alt: "A facilitator speaking to students during a collaborative learning event at an innovation centre",
  },
  {
    category: "Events",
    date: "Upcoming events",
    title: "Training and learning activities",
    image: "/images/news/bic-training-event.webp",
    alt: "Practical training activity",
  },
  {
    category: "Community",
    date: "Centre activities",
    title: "Building skills through practical learning",
    image: "/images/news/bic-community-activities.webp",
    alt: "Learners participating in a practical activity",
  },
];

export default function NewsEvents() {
  return (
    <section className="relative overflow-hidden bg-[#F7F8F5] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-[#E9A323]" />
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#005638]">
                News & Events
              </p>
            </div>

            <h2 className="text-3xl font-bold leading-[1.15] tracking-tight text-[#003D29] sm:text-4xl lg:text-5xl">
              What's happening
              <span className="block text-[#B47A12]">at BIC.</span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-gray-600">
              Stay informed about announcements, activities and events from
              Baruten Innovation Centre.
            </p>
          </div>

          <Link
            href="/news"
            className="group inline-flex w-fit items-center gap-3 text-sm font-bold text-[#005638]"
          >
            View all updates
            <span className="flex size-10 items-center justify-center rounded-full border border-[#005638]/20 transition-all duration-300 group-hover:bg-[#005638] group-hover:text-white">
              <ArrowUpRight size={18} />
            </span>
          </Link>
        </div>

        {/* News layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.25fr_0.75fr]">
          {/* Featured story */}
          <article className="group">
            <Link href="/news" className="block">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-gray-200">
                <Image
                  src={news[0].image}
                  alt={news[0].alt}
                  fill
                  sizes="(max-width: 1023px) 100vw, 60vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                <span className="absolute left-5 top-5 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#003D29]">
                  Featured
                </span>
              </div>

              <div className="pt-6">
                <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-gray-500">
                  <span className="text-[#B47A12]">{news[0].category}</span>

                  <span className="flex items-center gap-2">
                    <CalendarDays size={14} />
                    {news[0].date}
                  </span>
                </div>

                <h3 className="mt-4 max-w-2xl text-2xl font-bold leading-snug text-[#003D29] transition-colors group-hover:text-[#B47A12] sm:text-3xl">
                  {news[0].title}
                </h3>

                <p className="mt-3 max-w-xl text-sm leading-7 text-gray-600">
                  {news[0].description}
                </p>

                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#005638]">
                  Read more
                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </span>
              </div>
            </Link>
          </article>

          {/* Supporting stories */}
          <div className="flex flex-col divide-y divide-[#DDE3DC] border-t border-[#DDE3DC]">
            {news.slice(1).map((item) => (
              <article key={item.title} className="group py-7 first:pt-0">
                <Link
                  href="/news"
                  className="grid grid-cols-1 gap-5 sm:grid-cols-[140px_1fr] lg:grid-cols-1 xl:grid-cols-[140px_1fr]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-gray-200">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 639px) 100vw, 140px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-gray-500">
                      <span className="text-[#B47A12]">{item.category}</span>
                      <span>{item.date}</span>
                    </div>

                    <h3 className="mt-3 text-lg font-bold leading-snug text-[#003D29] transition-colors group-hover:text-[#B47A12]">
                      {item.title}
                    </h3>

                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#005638]">
                      Read story
                      <ArrowUpRight
                        size={16}
                        className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
