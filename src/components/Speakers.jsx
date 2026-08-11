import SpeakerCard from "./SpeakerCard";
import { SPEAKERS } from "../data/conferenceData";

export default function Speakers() {
  return (
    <section id="speakers" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-green">
            Meet Our Speakers
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-navy sm:text-4xl">
            Learn From the Best
          </h2>
          <span
            className="mx-auto mt-4 block h-1 w-14 rounded-full bg-blue"
            aria-hidden="true"
          />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SPEAKERS.map((speaker, index) => (
            <SpeakerCard key={speaker.id} speaker={speaker} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
