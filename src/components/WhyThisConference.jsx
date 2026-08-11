import { WHY_THIS_CONFERENCE } from "../data/conferenceData";
import useInView from "../hooks/useInView";

export default function WhyThisConference() {
  const { eyebrow, title, paragraphs, pullQuote } = WHY_THIS_CONFERENCE;
  const [ref, isInView] = useInView();

  return (
    <section id="why" className="bg-navy py-20 sm:py-24">
      <div
        ref={ref}
        className={`mx-auto max-w-3xl px-5 transition-all duration-700 sm:px-6 lg:px-8 ${
          isInView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-green">
            {eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
            {title}
          </h2>
        </div>

        <div className="mt-8 flex flex-col gap-5">
          {paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-[15px] leading-relaxed text-white/60 sm:text-base"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <blockquote className="mt-8 border-l-4 border-green bg-white/[0.04] px-6 py-5 font-display text-lg font-semibold leading-snug text-white sm:text-xl">
          {pullQuote}
        </blockquote>
      </div>
    </section>
  );
}
