import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Clock,
  Handshake,
  MessageSquare,
} from "lucide-react";
import ReactiveParticles from "@/components/ui/ReactiveParticles";

const contactDetails = [
  {
    icon: Mail,
    title: "Email Address",
    value: "Contact details coming soon",
    description: "Send us your enquiries by email.",
  },
  {
    icon: Phone,
    title: "Phone Number",
    value: "Contact details coming soon",
    description: "Speak with our team directly.",
  },
  {
    icon: MapPin,
    title: "Our Location",
    value: "Address to be confirmed",
    description: "Find and visit Baruten Innovation Centre.",
  },
];

export default function ContactPage() {
  return (
    <main className="bg-white">
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#F7F8F5]">
        <div className="pointer-events-none absolute inset-0 z-0 opacity-70">
          <ReactiveParticles variant="light" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="max-w-3xl">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-[#E9A323]" />
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#005638]">
                Contact Baruten Innovation Centre
              </p>
            </div>

            <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-[#003D29] sm:text-5xl lg:text-7xl">
              Let's start a
              <span className="block text-[#B47A12]">conversation.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-[#59645D] sm:text-lg">
              Have a question about our programmes, interested in working with
              us or looking for more information? We'd be happy to hear from
              you.
            </p>

            <Link
              href="#contact-information"
              className="group mt-9 inline-flex items-center gap-3 rounded-md bg-[#E9A323] px-7 py-4 text-sm font-bold text-[#202923] transition hover:bg-[#F5BD48]"
            >
              Get in Touch
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-[#FFFBEF] px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#B47A12]">
              We'd Love to Hear From You
            </p>

            <h2 className="max-w-xl text-3xl font-bold leading-tight text-[#003D29] sm:text-4xl lg:text-5xl">
              How can we help you?
            </h2>
          </div>

          <p className="max-w-xl text-base leading-8 text-[#59645D] lg:justify-self-end">
            Whether you want to learn more about our training programmes, make
            an enquiry or discuss a potential partnership, get in touch with
            Baruten Innovation Centre.
          </p>
        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section
        id="contact-information"
        className="bg-white px-5 py-20 sm:px-8 lg:px-10 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#005638]">
              Contact Information
            </p>

            <h2 className="text-3xl font-bold text-[#003D29] sm:text-4xl">
              Get in touch with us.
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {contactDetails.map((detail) => {
              const Icon = detail.icon;

              return (
                <article
                  key={detail.title}
                  className="border-t border-[#DDE3DC] py-8"
                >
                  <div className="flex size-12 items-center justify-center rounded-full bg-[#005638]/10 text-[#005638]">
                    <Icon size={22} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-[#003D29]">
                    {detail.title}
                  </h3>

                  <p className="mt-3 text-sm font-semibold text-[#B47A12]">
                    {detail.value}
                  </p>

                  <p className="mt-3 text-sm leading-7 text-[#59645D]">
                    {detail.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ENQUIRY FORM */}
      <section className="bg-[#F7F8F5] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#B47A12]">
              Send Us a Message
            </p>

            <h2 className="text-3xl font-bold leading-tight text-[#003D29] sm:text-4xl lg:text-5xl">
              Tell us what you have in mind.
            </h2>

            <p className="mt-6 text-base leading-8 text-[#59645D]">
              Fill in the enquiry form with your details and message. Our
              contact form will be connected to BIC's official email or
              submission system once those details are confirmed.
            </p>

            <div className="mt-10 flex items-start gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#E9A323]/20 text-[#B47A12]">
                <MessageSquare size={22} />
              </div>

              <div>
                <h3 className="font-bold text-[#003D29]">General Enquiries</h3>
                <p className="mt-2 text-sm leading-7 text-[#59645D]">
                  Ask us about our programmes, facilities and activities.
                </p>
              </div>
            </div>

            <div className="mt-7 flex items-start gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#E9A323]/20 text-[#B47A12]">
                <Handshake size={22} />
              </div>

              <div>
                <h3 className="font-bold text-[#003D29]">
                  Partnership Enquiries
                </h3>
                <p className="mt-2 text-sm leading-7 text-[#59645D]">
                  Interested in collaborating with BIC? We'd like to hear about
                  your ideas.
                </p>
              </div>
            </div>
          </div>

          {/* FORM DESIGN */}
          <div className="rounded-xl border border-[#DDE3DC] bg-white p-6 shadow-sm sm:p-10">
            <h3 className="text-2xl font-bold text-[#003D29]">
              Send an Enquiry
            </h3>

            <p className="mt-3 text-sm leading-7 text-[#59645D]">
              Complete the fields below.
            </p>

            <form
              action="mailto:YOUR_EMAIL_ADDRESS"
              method="post"
              encType="text/plain"
              className="mt-8 space-y-6"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-semibold text-[#003D29]"
                  >
                    Full Name
                  </label>

                  <input
                    id="name"
                    name="Name"
                    type="text"
                    placeholder="Your full name"
                    required
                    className="w-full rounded-md border border-[#DDE3DC] bg-[#F7F8F5] px-4 py-3 text-sm text-[#202923] outline-none transition placeholder:text-gray-400 focus:border-[#005638]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold text-[#003D29]"
                  >
                    Email Address
                  </label>

                  <input
                    id="email"
                    name="Email"
                    type="email"
                    placeholder="you@example.com"
                    required
                    className="w-full rounded-md border border-[#DDE3DC] bg-[#F7F8F5] px-4 py-3 text-sm text-[#202923] outline-none transition placeholder:text-gray-400 focus:border-[#005638]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-semibold text-[#003D29]"
                >
                  Subject
                </label>

                <select
                  id="subject"
                  name="Subject"
                  required
                  defaultValue=""
                  className="w-full rounded-md border border-[#DDE3DC] bg-[#F7F8F5] px-4 py-3 text-sm text-[#202923] outline-none transition focus:border-[#005638]"
                >
                  <option value="" disabled>
                    Select an enquiry type
                  </option>
                  <option value="Programme Enquiry">Programme Enquiry</option>
                  <option value="General Enquiry">General Enquiry</option>
                  <option value="Partnership">Partnership</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold text-[#003D29]"
                >
                  Your Message
                </label>

                <textarea
                  id="message"
                  name="Message"
                  rows={6}
                  placeholder="Write your message here..."
                  required
                  className="w-full resize-none rounded-md border border-[#DDE3DC] bg-[#F7F8F5] px-4 py-3 text-sm text-[#202923] outline-none transition placeholder:text-gray-400 focus:border-[#005638]"
                />
              </div>

              <button
                type="submit"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-md bg-[#005638] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#003D29]"
              >
                Send Message
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </button>

              <p className="text-xs leading-6 text-[#7A847D]">
                Email submission requires a configured email address and a
                compatible email application. A proper website form backend is
                recommended before launch.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* PARTNERSHIP CTA */}
      <section className="bg-white px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-xl bg-[#003D29] px-7 py-14 sm:px-12 lg:px-20 lg:py-16">
          <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-10 -top-10 size-52 rounded-full border border-[#E9A323]/20" />

          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E9A323]">
                Let's Work Together
              </p>

              <h2 className="mt-5 text-3xl font-bold text-white sm:text-4xl">
                Have an idea for a partnership?
              </h2>

              <p className="mt-4 text-base leading-7 text-white/70">
                Let's explore opportunities to support skills development,
                creativity and innovation together.
              </p>
            </div>

            <Link
              href="#contact-information"
              className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-md bg-[#E9A323] px-7 py-4 text-sm font-bold text-[#202923] transition hover:bg-[#F5BD48]"
            >
              Get in Touch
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
