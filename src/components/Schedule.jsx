import { FiCalendar } from "react-icons/fi";
import { SCHEDULE } from "../data/conferenceData";
import useInView from "../hooks/useInView";

export default function Schedule() {
  const { eyebrow, title, days, formats, note } = SCHEDULE;
  const [ref, isInView] = useInView();

  return (
    <section id="schedule" className="bg-light-blue/30 py-20 sm:py-24">
      <div
        ref={ref}
        className={`mx-auto max-w-4xl px-5 text-center transition-all duration-700 sm:px-6 lg:px-8 ${
          isInView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
          {eyebrow}
        </span>
        <h2 className="mt-3 font-display text-3xl font-extrabold text-navy sm:text-4xl">
          {title}
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {days.map((day) => (
            <div
              key={day.label}
              className="flex items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-light-blue/40 px-6 py-5"
            >
              <FiCalendar className="text-xl text-blue" aria-hidden="true" />
              <div className="text-left">
                <p className="text-sm font-bold text-navy">{day.label}</p>
                <p className="text-sm text-slate-500">{day.date}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {formats.map((format, index) => (
            <span
              key={format}
              className={`rounded-full border px-4 py-1.5 text-xs font-semibold ${
                index % 2 === 1
                  ? "border-green/20 text-green-dark"
                  : "border-blue/20 text-blue"
              } bg-white`}
            >
              {format}
            </span>
          ))}
        </div>

        <p className="mt-6 text-sm text-slate-400">{note}</p>
      </div>
    </section>
  );
}
