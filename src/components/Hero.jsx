import {
  FiCalendar,
  FiCheckCircle,
  FiMonitor,
  FiVideo,
  FiArrowRight,
  FiArrowDown,
} from "react-icons/fi";
import { CONFERENCE, REGISTRATION_URL } from "../data/conferenceData";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-navy">
      {/* Ambient background glow — decorative only */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-blue/20 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-20 h-[420px] w-[420px] rounded-full bg-bright-blue/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-[8%] h-[260px] w-[260px] rounded-full bg-green/10 blur-[110px]"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 py-16 sm:px-6 md:py-20 lg:grid-cols-2 lg:gap-10 lg:px-8 lg:py-28">
        {/* Left column — copy */}
        <div className="animate-fade-slide-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-white/80">
            {CONFERENCE.eyebrow} <span aria-hidden="true">💙</span>
          </span>

          <h1 className="mt-6 font-display text-[2.75rem] font-extrabold uppercase leading-[0.98] tracking-tight text-white sm:text-6xl md:text-7xl">
            <span className="block">{CONFERENCE.headlineTop}</span>
            <span className="block bg-gradient-to-r from-[#3B82F6] via-[#155EEF] to-[#60A5FA] bg-clip-text text-transparent">
              {CONFERENCE.headlineBottom}
            </span>
          </h1>

          <p className="mt-5 text-lg font-semibold text-white sm:text-xl">
            {CONFERENCE.subtitle}
          </p>

          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-white/60 sm:text-base">
            {CONFERENCE.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={REGISTRATION_URL}
              className="group inline-flex items-center gap-2 rounded-lg bg-green px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-green-dark hover:shadow-[0_0_24px_2px_rgba(22,163,74,0.35)] active:scale-[0.98]"
            >
              Register for Free{" "}
              <FiArrowRight
                className="transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <a
              href="#expect"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/5"
            >
              Learn More <FiArrowDown aria-hidden="true" />
            </a>
          </div>

          {/* Event info strip */}
          <div className="mt-10 grid grid-cols-1 gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:grid-cols-3 sm:gap-2 sm:p-4">
            <InfoItem
              icon={<FiCalendar aria-hidden="true" />}
              text={CONFERENCE.dateShort}
            />
            <InfoItem
              icon={<FiMonitor aria-hidden="true" />}
              text={CONFERENCE.format}
              divider
            />
            <InfoItem
              icon={<FiVideo aria-hidden="true" />}
              text={CONFERENCE.platform}
              divider
            />
          </div>
        </div>

        {/* Right column — visual */}
        <div
          className="relative animate-fade-slide-up lg:justify-self-end"
          style={{ animationDelay: "150ms" }}
        >
          <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0B1F45] via-[#0A1730] to-[#020B1D] shadow-2xl sm:aspect-[5/6] lg:mx-auto">
            {/* Stage-light rays — decorative */}
            <div aria-hidden="true" className="absolute inset-0 opacity-70">
              <div className="absolute left-1/2 top-0 h-full w-40 -translate-x-1/2 -skew-x-6 bg-gradient-to-b from-blue/25 via-blue/5 to-transparent" />
              <div className="absolute left-[30%] top-0 h-full w-24 -translate-x-1/2 skew-x-6 bg-gradient-to-b from-bright-blue/15 via-transparent to-transparent" />
              <div className="absolute left-[70%] top-0 h-full w-24 -translate-x-1/2 -skew-x-3 bg-gradient-to-b from-bright-blue/15 via-transparent to-transparent" />
            </div>

            {/* Audience silhouette row */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent"
            />

            <div className="relative flex h-full flex-col items-center justify-center px-8 text-center">
              <span className="text-2xl font-semibold uppercase tracking-[0.3em] text-white/50">
                DCH
              </span>
              <span className="mt-2 font-display text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl">
                Conference
              </span>
              <span className="font-display text-3xl font-extrabold uppercase leading-tight text-blue sm:text-4xl">
                2026
              </span>
            </div>
          </div>

          {/* Save the date badge */}
          <div
            aria-hidden="false"
            className="animate-float absolute -bottom-6 -left-4 flex h-28 w-28 rotate-[-8deg] flex-col items-center justify-center rounded-full border-2 border-dashed border-green/70 bg-blue text-center shadow-xl sm:h-32 sm:w-32"
          >
            <span className="font-display text-[11px] font-bold uppercase leading-tight text-white sm:text-xs">
              Save
            </span>
            <span className="font-display text-[11px] font-bold uppercase leading-tight text-white sm:text-xs">
              the Date
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoItem({ icon, text, divider }) {
  return (
    <div
      className={`flex items-center gap-2.5 px-1 sm:px-3 ${
        divider ? "sm:border-l sm:border-white/10" : ""
      }`}
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-light-blue text-blue text-base ">
        {icon}
      </span>
      <span className="text-sm font-medium text-white/85">{text}</span>
    </div>
  );
}
