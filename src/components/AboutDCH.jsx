import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { ABOUT_DCH } from "../data/conferenceData";

export default function AboutDCH() {
  return (
    <div className="relative">
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
        {ABOUT_DCH.eyebrow}
      </span>
      <h2 className="mt-3 font-display text-2xl font-extrabold text-navy sm:text-3xl">
        {ABOUT_DCH.heading}
      </h2>
      <p className="mt-2 text-sm font-semibold text-green-dark">
        {ABOUT_DCH.tagline}
      </p>
      <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-600">
        {ABOUT_DCH.description}
      </p>

      <Link
        to="/about"
        className="mt-6 inline-flex items-center gap-2 rounded-lg border border-green/30 px-6 py-3 text-sm font-semibold text-green-dark transition-colors duration-200 hover:bg-light-green"
      >
        Learn More About DCH <FiArrowRight aria-hidden="true" />
      </Link>

      {/* Watermark — decorative only */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 right-0 hidden select-none font-display text-8xl font-extrabold text-slate-100 lg:block"
      >
        DCH
      </span>
    </div>
  );
}
