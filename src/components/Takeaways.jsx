import {
  FiBookOpen,
  FiUsers,
  FiTrendingUp,
  FiCompass,
  FiTarget,
} from "react-icons/fi";
import { TAKEAWAYS } from "../data/conferenceData";
import useInView from "../hooks/useInView";

const ICONS = { FiBookOpen, FiUsers, FiTrendingUp, FiCompass, FiTarget };

export default function Takeaways() {
  const { eyebrow, title, description, items } = TAKEAWAYS;

  return (
    <section id="expect" className="bg-navy py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-green">
            {eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-white/60 sm:text-base">
            {description}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {items.map((item, index) => (
            <TakeawayCard key={item.label} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TakeawayCard({ item, index }) {
  const [ref, isInView] = useInView();
  const Icon = ICONS[item.icon];
  const isGreen = index == 1 || index == 3;

  return (
    <div
      ref={ref}
      className={`group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-500 hover:-translate-y-1 hover:bg-white/[0.06] ${
        isGreen ? "hover:border-green/40" : "hover:border-blue/40"
      } ${isInView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
      style={{ transitionDelay: isInView ? `${index * 100}ms` : "0ms" }}
    >
      <span
        className={`flex h-12 w-12 items-center justify-center rounded-full text-xl text-white transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${
          isGreen ? "bg-green" : "bg-blue"
        }`}
      >
        <Icon aria-hidden="true" />
      </span>
      <h3 className="mt-5 text-base font-bold text-white">{item.label}</h3>
      <p className="mt-2 text-sm leading-relaxed text-white/55">
        {item.description}
      </p>
    </div>
  );
}
