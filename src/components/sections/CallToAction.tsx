import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ReactiveParticles from "@/components/ui/ReactiveParticles";

export default function CallToAction() {
  return (
    <section className="bg-white px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
      <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-xl bg-[#003D29] px-6 py-14 sm:px-12 sm:py-16 lg:px-20 lg:py-20">
        {/* Animated background */}
        <div className="pointer-events-none absolute inset-0 z-0 opacity-30">
          <ReactiveParticles />
        </div>

        {/* Decorative circles */}
        <div className="pointer-events-none absolute -right-20 -top-28 z-0 size-80 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-10 -top-16 z-0 size-60 rounded-full border border-[#E9A323]/20" />

        <div className="relative z-10 flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-[#E9A323]" />
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E9A323]">
                Take the next step
              </p>
            </div>

            <h2 className="text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-5xl">
              Your future starts
              <span className="block text-[#E9A323]">with a new skill.</span>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
              Explore the training opportunities available at Baruten Innovation
              Centre and take a step towards developing your skills.
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-4 sm:flex-row lg:flex-col">
            <Link
              href="/register"
              className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-md bg-[#E9A323] px-7 py-4 text-sm font-bold text-[#202923] transition-all duration-300 hover:bg-[#F5BD48] hover:shadow-lg hover:shadow-black/10"
            >
              Apply for a Programme
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/contact"
              className="inline-flex min-h-14 items-center justify-center rounded-md border border-white/40 px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-[#003D29]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
