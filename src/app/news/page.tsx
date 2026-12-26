import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  Newspaper,
  Megaphone,
  Images,
} from "lucide-react";
import ReactiveParticles from "@/components/ui/ReactiveParticles";

const newsItems = [
  {
    category: "News & Updates",
    title: "Updates from Baruten Innovation Centre",
    description:
      "Stay informed about activities, announcements and developments at Baruten Innovation Centre.",
    image: "/images/news/bic-community-workshop.webp",
    alt: "Activities at Baruten Innovation Centre",
    date: "Coming Soon",
  },
  {
    category: "Training",
    title: "Learning and Skills Development",
    description:
      "Discover updates about practical learning and vocational skills development at BIC.",
    image: "/images/news/bic-training-event.webp",
    alt: "Learning and skills development",
    date: "Coming Soon",
  },
  {
    category: "Innovation",
    title: "Exploring Creativity and New Ideas",
    description:
      "Follow stories about creativity, innovation and the exploration of practical ideas.",
    image: "public/images/news/bic-community-activities.webp",
    alt: "Innovation and creative activities",
    date: "Coming Soon",
  },
];

export default function NewsPage() {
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
                News & Events
              </p>
            </div>

            <h1 className="max-w-2xl text-4xl font-bold leading-[1.12] tracking-tight text-[#003D29] sm:text-5xl lg:text-6xl">
              Stay connected.
              <span className="block text-[#B47A12]">Stay informed.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#59645D]">
              Discover the latest news, announcements, activities and
              developments from Baruten Innovation Centre.
            </p>

            <Link
              href="#latest-news"
              className="group mt-9 inline-flex items-center gap-3 rounded-md bg-[#E9A323] px-7 py-4 text-sm font-bold text-[#202923] transition hover:bg-[#F5BD48]"
            >
              Explore Updates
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
                src="/images/news/bic-news-hero.webp"
                alt="Students collaborating during a practical skills development session at Baruten Innovation Centre"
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
              What's Happening at BIC
            </p>

            <h2 className="max-w-xl text-3xl font-bold leading-tight text-[#003D29] sm:text-4xl lg:text-5xl">
              Stories, activities and updates that matter.
            </h2>
          </div>

          <p className="max-w-xl text-base leading-8 text-[#59645D] lg:justify-self-end">
            This is where you can follow activities at Baruten Innovation
            Centre, learn about upcoming events and stay informed about
            developments across our programmes and initiatives.
          </p>
        </div>
      </section>

      {/* LATEST NEWS */}
      <section
        id="latest-news"
        className="bg-white px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#005638]">
                From the Centre
              </p>

              <h2 className="text-3xl font-bold tracking-tight text-[#003D29] sm:text-4xl lg:text-5xl">
                Latest News
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-[#59645D]">
              News, announcements and stories from across BIC.
            </p>
          </div>

          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {newsItems.map((item, index) => (
              <article key={item.title} className="group">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#F7F8F5]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />

                  <span className="absolute left-4 top-4 rounded-md bg-white px-4 py-2 text-xs font-bold text-[#005638]">
                    {item.category}
                  </span>
                </div>

                <div className="mt-6 flex items-center gap-2 text-xs font-medium text-[#B47A12]">
                  <CalendarDays size={15} />
                  {item.date}
                </div>

                <h3 className="mt-4 text-xl font-bold leading-snug text-[#003D29] transition-colors group-hover:text-[#B47A12]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#59645D]">
                  {item.description}
                </p>

                <div className="mt-6 h-[2px] w-12 bg-[#E9A323]" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EVENTS */}
      <section className="bg-[#F7F8F5] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src="/images/news/bic-news-training.webp"
                alt="Events and activities at BIC"
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover transition duration-700 hover:scale-105"
              />
            </div>

            <div className="absolute -bottom-5 -right-5 h-24 w-24 rounded-full bg-[#E9A323]/30" />
          </div>

          <div className="relative z-10">
            <div className="mb-5 flex items-center gap-3">
              <CalendarDays size={23} className="text-[#005638]" />
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B47A12]">
                Events & Activities
              </p>
            </div>

            <h2 className="text-3xl font-bold leading-tight text-[#003D29] sm:text-4xl lg:text-5xl">
              Be part of what's happening.
            </h2>

            <p className="mt-6 text-base leading-8 text-[#59645D]">
              Find updates about activities, programmes and events organised by
              Baruten Innovation Centre. Check back for announcements and
              information about upcoming activities.
            </p>

            <div className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-[#005638]">
              <Megaphone size={20} />
              <span>Event announcements coming soon.</span>
            </div>
          </div>
        </div>
      </section>

      {/* NEWS CATEGORIES */}
      <section className="bg-white px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-2xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#005638]">
              Stay Connected
            </p>

            <h2 className="text-3xl font-bold leading-tight text-[#003D29] sm:text-4xl lg:text-5xl">
              Explore updates from different areas.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="border-t border-[#DDE3DC] py-8">
              <Newspaper size={28} className="text-[#005638]" />
              <h3 className="mt-6 text-xl font-bold text-[#003D29]">
                Centre News
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#59645D]">
                General announcements and updates from BIC.
              </p>
            </div>

            <div className="border-t border-[#DDE3DC] py-8">
              <CalendarDays size={28} className="text-[#005638]" />
              <h3 className="mt-6 text-xl font-bold text-[#003D29]">Events</h3>
              <p className="mt-3 text-sm leading-7 text-[#59645D]">
                Information about activities and upcoming events.
              </p>
            </div>

            <div className="border-t border-[#DDE3DC] py-8">
              <Images size={28} className="text-[#005638]" />
              <h3 className="mt-6 text-xl font-bold text-[#003D29]">
                Highlights
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#59645D]">
                Photographs and highlights from centre activities.
              </p>
            </div>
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
                Discover BIC
              </p>

              <h2 className="mt-5 text-3xl font-bold text-white sm:text-4xl">
                Be part of the journey.
              </h2>

              <p className="mt-4 text-base leading-7 text-white/70">
                Discover our programmes and learn more about what Baruten
                Innovation Centre has to offer.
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
