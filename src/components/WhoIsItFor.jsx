import { FiCheckCircle } from "react-icons/fi";
import { WHO_ITS_FOR } from "../data/conferenceData";
import useInView from "../hooks/useInView";

export default function WhoIsItFor() {
  const { eyebrow, title, personas, tags, note, freeNote } = WHO_ITS_FOR;

  return (
    <section id="who" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-green">
            {eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-navy sm:text-4xl">
            {title}
          </h2>
          <span
            className="mx-auto mt-4 block h-1 w-14 rounded-full bg-blue"
            aria-hidden="true"
          />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {personas.map((persona, index) => (
            <PersonaCard key={persona.label} persona={persona} index={index} />
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          {tags.map((tag, index) => (
            <span
              key={tag}
              className={`rounded-full border border-slate-200 px-4 py-1.5 text-xs font-semibold ${index % 2 === 1 ? "bg-light-green/50 text-green-dark" : "bg-light-blue/50 text-navy"}`}
            >
              {tag}
            </span>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-lg text-center text-[15px] text-slate-500">
          {note}
        </p>

        <div className="mx-auto mt-6 flex w-fit items-center gap-2 rounded-full bg-light-green px-5 py-2.5">
          <FiCheckCircle className="text-green-dark" aria-hidden="true" />
          <span className="text-sm font-bold text-green-dark">{freeNote}</span>
        </div>
      </div>
    </section>
  );
}

function PersonaCard({ persona, index }) {
  const [ref, isInView] = useInView();
  const isGreen = index % 2 === 1;

  return (
    <div
      ref={ref}
      className={`rounded-2xl border bg-white p-6 text-center shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-md ${
        isGreen
          ? "border-green/20 hover:border-green/40"
          : "border-slate-200 hover:border-blue/40"
      } ${isInView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
      style={{ transitionDelay: isInView ? `${index * 100}ms` : "0ms" }}
    >
      <h3 className="flex items-center justify-center gap-2 text-base font-bold text-navy">
        {persona.label}
      </h3>
      <p className="mt-2 text-sm text-slate-500">{persona.description}</p>
    </div>
  );
}
