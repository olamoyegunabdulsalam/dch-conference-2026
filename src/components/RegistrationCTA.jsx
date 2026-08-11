import { FiCheckCircle, FiArrowRight } from "react-icons/fi";
import { REGISTRATION_URL } from "../data/conferenceData";
import useInView from "../hooks/useInView";

export default function RegistrationCTA() {
  const [ref, isInView] = useInView();

  return (
    <section className="bg-white px-5 pb-20 sm:px-6 sm:pb-24 lg:px-8">
      <div
        ref={ref}
        className={`relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-br from-dark-blue via-navy to-navy px-6 py-10 shadow-xl transition-all duration-700 sm:px-10 sm:py-12 ${
          isInView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -left-10 h-64 w-64 rounded-full bg-green/10 blur-[100px]"
        />
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-green/70 text-2xl text-green">
              <FiCheckCircle aria-hidden="true" />
            </span>
            <h2 className="font-display text-2xl font-extrabold leading-snug text-white sm:text-3xl">
              Ready to become{" "}
              <span className="text-blue">INTERVIEW READY?</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-white/65">
            Join hundreds of ambitious individuals for two days of practical
            conversations, career insights, and everything you need to position
            yourself to get hired.
          </p>

          <a
            href={REGISTRATION_URL}
            className="group inline-flex shrink-0 items-center gap-2 rounded-lg bg-green px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-green-dark hover:shadow-[0_0_18px_2px_rgba(22,163,74,0.25)]"
          >
            Register for Free{" "}
            <FiArrowRight
              className="transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
