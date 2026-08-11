import {
  FiCalendar,
  FiCheckCircle,
  FiMonitor,
  FiVideo,
  FiArrowRight,
} from "react-icons/fi";
import { CONFERENCE, REGISTRATION_URL } from "../data/conferenceData";

export default function EventDetails() {
  return (
    <div>
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
        Event Details
      </span>

      <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
        <ul className="flex flex-col gap-4">
          <DetailRow
            icon={<FiCalendar aria-hidden="true" />}
            text={CONFERENCE.dateShort}
          />
          <DetailRow
            icon={<FiMonitor aria-hidden="true" />}
            text={CONFERENCE.format}
          />
          <DetailRow
            icon={<FiVideo aria-hidden="true" />}
            text={CONFERENCE.platform}
          />
        </ul>

        <a
          href={REGISTRATION_URL}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-green px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-green-dark hover:shadow-[0_0_20px_2px_rgba(21,94,239,0.3)]"
        >
          Register Now <FiArrowRight aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

function DetailRow({ icon, text, isGreen }) {
  return (
    <li className="flex items-center gap-3">
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-lg ${
          isGreen ? "bg-light-green text-green-dark" : "bg-light-blue text-blue"
        }`}
      >
        {icon}
      </span>
      <span className="text-sm font-medium text-navy">{text}</span>
    </li>
  );
}
