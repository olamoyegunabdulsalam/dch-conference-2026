import { ABOUT_CONFERENCE } from "../data/conferenceData";
import useInView from "../hooks/useInView";

export default function AboutConference() {
  const [ref, isInView] = useInView();

  return (
    <section id="about-conference" className="bg-white py-20 sm:py-24">
      <div
        ref={ref}
        className={`mx-auto max-w-3xl px-5 text-center transition-all duration-700 sm:px-6 lg:px-8 ${
          isInView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-green">
          {ABOUT_CONFERENCE.eyebrow}
        </span>
        <h2 className="mt-3 font-display text-3xl font-extrabold text-navy sm:text-4xl">
          {ABOUT_CONFERENCE.title}
        </h2>
        <span
          className="mx-auto mt-4 block h-1 w-14 rounded-full bg-blue"
          aria-hidden="true"
        />
        <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-slate-600 sm:text-base">
          {ABOUT_CONFERENCE.description.split("opportunities")[0]}
          <span>opportunities</span>
          {ABOUT_CONFERENCE.description.split("opportunities")[1]}
        </p>
      </div>
    </section>
  );
}
