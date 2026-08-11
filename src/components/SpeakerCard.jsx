import { FaLinkedinIn } from "react-icons/fa6";
import ImagePlaceholder from "./ui/ImagePlaceholder";
import useInView from "../hooks/useInView";

export default function SpeakerCard({ speaker, index }) {
  const [ref, isInView] = useInView();
  const isGreen = index % 2 === 1;

  return (
    <div
      ref={ref}
      className={`group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lg ${
        isInView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      }`}
      style={{ transitionDelay: isInView ? `${index * 100}ms` : "0ms" }}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-light-blue">
        {speaker.image ? (
          <img
            src={speaker.image}
            alt={speaker.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <ImagePlaceholder
            label={speaker.name}
            className="h-full w-full transition-transform duration-500 group-hover:scale-105"
          />
        )}

        {speaker.tag && (
          <span className="absolute left-3 top-3 rounded-full bg-navy/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
            {speaker.tag}
          </span>
        )}
      </div>

      <div className="p-5">
        <h3 className="text-[15px] font-bold leading-snug text-navy">
          {speaker.name}
        </h3>
        {speaker.role && (
          <p
            className={`mt-1 text-sm font-medium ${isGreen ? "text-green-dark" : "text-blue"}`}
          >
            {speaker.role}
          </p>
        )}
        {speaker.subrole && (
          <p className="mt-0.5 text-xs text-slate-500">{speaker.subrole}</p>
        )}

        <a
          href={speaker.linkedin}
          aria-label={`${speaker.name} on LinkedIn`}
          className={`mt-3 inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-200 ${isGreen ? "bg-light-green text-green-dark hover:bg-green hover:text-white" : "bg-light-blue text-blue hover:bg-blue hover:text-white"}`}
        >
          <FaLinkedinIn className="text-sm" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
