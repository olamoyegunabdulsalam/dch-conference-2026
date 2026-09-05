import Hero from "../components/Hero";
import AboutConference from "../components/AboutConference";
import WhyThisConference from "../components/WhyThisConference";
import WhoIsItFor from "../components/WhoIsItFor";
import Takeaways from "../components/Takeaways";
import Speakers from "../components/Speakers";
import AskHr from "../components/AskHr";
import Schedule from "../components/Schedule";
import EventDetails from "../components/EventDetails";
import AboutDCH from "../components/AboutDCH";
import RegistrationCTA from "../components/RegistrationCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutConference />
      <WhyThisConference />
      <WhoIsItFor />
      <Takeaways />
      <Speakers />
      <AskHr/>
      <Schedule />

      <section id="details" className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-5 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <EventDetails />
          <AboutDCH />
        </div>
      </section>

      <RegistrationCTA />
    </>
  );
}
