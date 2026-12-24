import { Building2, GraduationCap, Lightbulb, Wrench } from "lucide-react";

const features = [
  {
    number: "01",
    icon: Building2,
    title: "Practical Training Facilities",
    description:
      "Training environments that support hands-on learning and practical skill development.",
  },
  {
    number: "02",
    icon: Wrench,
    title: "Hands-on Skill Development",
    description:
      "Opportunities to develop useful abilities through practical activities and experience.",
  },
  {
    number: "03",
    icon: GraduationCap,
    title: "Vocational Learning",
    description:
      "Training programmes that help individuals explore and develop vocational skills.",
  },
  {
    number: "04",
    icon: Lightbulb,
    title: "Innovation & Creativity",
    description:
      "An environment that encourages creative thinking, problem-solving and new ideas.",
  },
];

export default function WhyChooseBIC() {
  return (
    <section className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
      {/* Background accent */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#005638]/[0.035] blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        {/* Left content */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-[2px] w-9 bg-[#E9A323]" />
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#005638]">
              The BIC Difference
            </p>
          </div>

          <h2 className="max-w-lg text-3xl font-bold leading-[1.15] tracking-tight text-[#003D29] sm:text-4xl lg:text-5xl">
            More than learning.
            <span className="block text-[#B47A12]">A place to grow.</span>
          </h2>

          <p className="mt-6 max-w-md text-base leading-8 text-gray-600">
            We believe meaningful development comes from combining knowledge
            with practical experience, creativity and the opportunity to grow.
          </p>
        </div>

        {/* Right feature list */}
        <div className="divide-y divide-[#DDE3DC] border-t border-[#DDE3DC]">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.number}
                className="group grid grid-cols-[38px_1fr] items-start gap-4 py-8 transition-colors duration-300 hover:bg-[#F7F8F5] sm:grid-cols-[55px_1fr] sm:gap-6 sm:px-4"
              >
                <span className="pt-1 text-sm font-bold text-[#B47A12]">
                  {feature.number}
                </span>

                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#005638]/[0.07] transition-colors duration-300 group-hover:bg-[#005638]">
                      <Icon
                        size={19}
                        strokeWidth={1.7}
                        className="text-[#005638] transition-colors duration-300 group-hover:text-white"
                      />
                    </div>

                    <h3 className="text-lg font-bold text-[#003D29] sm:text-xl">
                      {feature.title}
                    </h3>
                  </div>

                  <p className="mt-3 max-w-lg text-sm leading-7 text-gray-600">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
