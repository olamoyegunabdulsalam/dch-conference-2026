import { Link } from "react-router-dom";
import { FiArrowRight, FiArrowLeft } from "react-icons/fi";
import { ABOUT_PAGE, REGISTRATION_URL } from "../data/conferenceData";

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Page header */}
      <section className="relative overflow-hidden bg-navy py-16 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/3 h-[420px] w-[420px] rounded-full bg-blue/20 blur-[140px]"
        />
        <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-white/60 transition-colors hover:text-white"
          >
            <FiArrowLeft aria-hidden="true" /> Back to Home
          </Link>
          <span className="mt-6 block text-xs font-bold uppercase tracking-[0.2em] text-green">
            Our Story
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-5xl">
            About David Career Hub
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-white/60 sm:text-base">
            Where talent meets opportunity the story
            behind David Career Hub and the mission it was built on.
          </p>
        </div>
      </section>

      <AboutSection data={ABOUT_PAGE.dch} />

      {/* CTA */}
      <section className="bg-light-blue py-16 sm:py-20">
        <div className="mx-auto max-w-2xl px-5 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">
            Ready to become INTERVIEW READY?
          </h2>
          <p className="mt-3 text-[15px] text-slate-600">
            Join us for DCH Conference 2026 — free to attend.
          </p>
          <a
            href={REGISTRATION_URL}
            className="group mt-6 inline-flex items-center gap-2 rounded-lg bg-green px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-green-dark hover:shadow-[0_0_20px_2px_rgba(22,163,74,0.3)]"
          >
            Register for Free{" "}
            <FiArrowRight
              className="transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
        </div>
      </section>
    </div>
  );
}

function AboutSection({ data }) {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
          {data.eyebrow}
        </span>
        <h2 className="mt-3 font-display text-2xl font-extrabold text-navy sm:text-3xl">
          {data.title}
        </h2>
        <span
          className="mx-auto mt-4 block h-1 w-14 rounded-full bg-green"
          aria-hidden="true"
        />

        <p className="mt-6 text-lg font-medium leading-relaxed text-navy">
          {data.intro}
        </p>

        <div className="mt-6 flex flex-col gap-5">
          {data.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-[15px] leading-relaxed text-slate-600 sm:text-base"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {data.pullQuote && (
          <blockquote className="my-8 border-l-4 border-green bg-light-blue/60 px-6 py-5 font-display text-lg font-semibold leading-snug text-navy sm:text-xl">
            {data.pullQuote}
          </blockquote>
        )}

        {data.closing && (
          <p className="text-[15px] leading-relaxed text-slate-600 sm:text-base">
            {data.closing}
          </p>
        )}

        <p className="mt-8 font-display text-base font-bold text-blue sm:text-lg">
          {data.tagline}
        </p>
      </div>
    </section>
  );
}

