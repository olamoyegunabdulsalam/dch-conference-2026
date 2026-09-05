import { FiMessageCircle, FiArrowRight } from "react-icons/fi";
import { ASK_HR } from "../data/conferenceData";
import useInView from "../hooks/useInView";

const SAMPLE_QUESTIONS = [
  "Why does my CV keep getting ghosted?",
  "What do recruiters actually look for?",
  "That one interview question that always throws me off",
];

export default function AskHR() {
  const { eyebrow, title, description, instruction, deadlineNote, closingNote, formUrl } = ASK_HR;
  const [ref, isInView] = useInView();

  return (
    <section id="ask-hr" className="bg-light-green/50 py-20 sm:py-24">
      <div
        ref={ref}
        className={`mx-auto max-w-3xl px-5 text-center transition-all duration-700 sm:px-6 lg:px-8 ${
          isInView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-green-dark shadow-sm">
          <FiMessageCircle aria-hidden="true" /> {eyebrow}
        </span>

        <h2 className="mt-5 font-display text-3xl font-extrabold text-navy sm:text-4xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-slate-600 sm:text-base">
          {description}
        </p>

        <div className="mx-auto mt-8 flex max-w-lg flex-col gap-3">
          {SAMPLE_QUESTIONS.map((question) => (
            <div
              key={question}
              className="rounded-xl border border-green/20 bg-white px-5 py-3 text-left text-sm font-medium text-navy shadow-sm"
            >
              "{question}"
            </div>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-md text-sm font-semibold text-navy">{instruction}</p>

        <a
          href={formUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-green px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-green-dark hover:shadow-[0_0_20px_2px_rgba(34,197,94,0.35)]"
        >
          Submit Your Question <FiArrowRight aria-hidden="true" />
        </a>

        <p className="mx-auto mt-5 max-w-md text-xs font-medium uppercase tracking-wide text-green-dark">
          {deadlineNote}
        </p>
        <p className="mx-auto mt-4 max-w-lg text-sm text-slate-500">{closingNote}</p>
      </div>
    </section>
  );
}
