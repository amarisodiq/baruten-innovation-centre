
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

const programmeCategories = [
  {
    category: "Information & Communication Technology (ICT)",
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
    category: "Fashion, Beauty & Lifestyle",
    programmes: [
      "Fashion Design and Tailoring",
      "Hairdressing and Styling",
      "Beauty and Cosmetology",
      "Monogramming",
    ],
  },
  {
    category: "Engineering & Technical Trades",
    programmes: [
      "Welding and Fabrication",
      "Automobile Repair",
      "Building and Construction",
    ],
  },
  {
    category: "Agriculture & Agribusiness",
    programmes: [
      "Crop Production",
      "Livestock Production",
      "Agriculture Value Chain Training",
    ],
  },
  {
    category: "Creative Media & Photography",
    programmes: ["Photography", "Cinematography"],
  },
  {
    category: "Furniture & Wood Technology",
    programmes: ["Furniture Design", "Wood Technology"],
  },
  {
    category: "Entrepreneurship & Business Development",
    programmes: ["Entrepreneurship", "Business Development"],
  },
];

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setError("");
    setSuccess(false);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const application = {
      full_name: String(formData.get("fullName")).trim(),
      email: String(formData.get("email")).trim(),
      phone: String(formData.get("phone")).trim(),
      programme: String(formData.get("programme")),
      message: String(formData.get("message") || "").trim() || null,
    };

    try {
      const { error: submissionError } = await supabase
        .from("student_applications")
        .insert(application);

      if (submissionError) {
        throw submissionError;
      }

      setSuccess(true);
      form.reset();
    } catch (err) {
      console.error("Application submission error:", err);
      setError(
        "We couldn't submit your application. Please check your connection and try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#F7F8F5]">
      <section className="bg-white px-6 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Link
            href="/"
            className="mb-10 inline-flex items-center gap-2 text-sm text-[#59645D] hover:text-[#005638]"
          >
            <ArrowLeft size={16} />
            Back to home
          </Link>

          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#B47A12]">
              Student Application
            </p>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-[#003D29] md:text-6xl">
              Take the first step towards your future.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[#59645D] md:text-lg">
              Interested in learning a new skill? Complete the application form
              below to express your interest in a programme at Baruten
              Innovation Centre.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#B47A12]">
              Apply to BIC
            </p>

            <h2 className="mt-4 text-3xl font-bold text-[#003D29]">
              Your learning journey starts here.
            </h2>

            <p className="mt-5 leading-8 text-[#59645D]">
              Tell us a little about yourself and select the training programme
              you are interested in.
            </p>

            <div className="mt-10 border-l-2 border-[#E9A323] pl-5">
              <p className="font-semibold text-[#003D29]">
                Available Programme Categories
              </p>

              <ul className="mt-4 space-y-3 text-sm text-[#59645D]">
                {programmeCategories.map((item) => (
                  <li key={item.category}>
                    <span className="font-medium text-[#003D29]">
                      {item.category}
                    </span>
                    <ul className="ml-4 mt-2 space-y-2">
                      {item.programmes.map((programme) => (
                        <li key={programme}>• {programme}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E5E9E3] bg-white p-6 shadow-sm md:p-10">
            {success ? (
              <div className="py-12 text-center">
                <CheckCircle2 size={48} className="mx-auto text-[#005638]" />

                <h2 className="mt-6 text-2xl font-bold text-[#003D29]">
                  Application submitted!
                </h2>

                <p className="mt-3 text-sm leading-7 text-[#59645D]">
                  Thank you for applying to Baruten Innovation Centre. Your
                  application has been received.
                </p>

                <button
                  onClick={() => setSuccess(false)}
                  className="mt-7 font-semibold text-[#005638] hover:underline"
                >
                  Submit another application
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-[#003D29]">
                  Application Form
                </h2>

                <p className="mt-2 text-sm text-[#59645D]">
                  Please provide your details below.
                </p>

                {error && (
                  <div
                    role="alert"
                    className="mt-6 rounded-lg bg-red-50 p-4 text-sm text-red-700"
                  >
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="mb-2 block text-sm font-medium text-[#202923]"
                    >
                      Full Name
                    </label>

                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      placeholder="Enter your full name"
                      required
                      autoComplete="name"
                      className="w-full rounded-lg border border-[#DCE2DB] px-4 py-3 text-sm outline-none focus:border-[#005638]"
                    />
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-medium text-[#202923]"
                      >
                        Email Address
                      </label>

                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        required
                        autoComplete="email"
                        className="w-full rounded-lg border border-[#DCE2DB] px-4 py-3 text-sm outline-none focus:border-[#005638]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-2 block text-sm font-medium text-[#202923]"
                      >
                        Phone Number
                      </label>

                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="Enter your phone number"
                        required
                        autoComplete="tel"
                        className="w-full rounded-lg border border-[#DCE2DB] px-4 py-3 text-sm outline-none focus:border-[#005638]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="programme"
                      className="mb-2 block text-sm font-medium text-[#202923]"
                    >
                      Select Programme
                    </label>

                    <select
                      id="programme"
                      name="programme"
                      required
                      defaultValue=""
                      className="w-full rounded-lg border border-[#DCE2DB] bg-white px-4 py-3 text-sm outline-none focus:border-[#005638]"
                    >
                      <option value="" disabled>
                        Choose a programme
                      </option>

                      {programmeCategories.map((category) => (
                        <optgroup
                          key={category.category}
                          label={category.category}
                        >
                          {category.programmes.map((programme) => (
                            <option key={programme} value={programme}>
                              {programme}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm font-medium text-[#202923]"
                    >
                      Additional Information (Optional)
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      placeholder="Tell us anything else you would like us to know..."
                      className="w-full resize-none rounded-lg border border-[#DCE2DB] px-4 py-3 text-sm outline-none focus:border-[#005638]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-3 rounded-lg bg-[#005638] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#003D29] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? "Submitting..." : "Submit Application"}
                    {!loading && <ArrowRight size={17} />}
                  </button>

                  <p className="text-center text-xs leading-6 text-[#879087]">
                    Your information will be used for application purposes.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
