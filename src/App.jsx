import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Speakers from "./components/Speakers";
import WhatToExpect from "./components/WhatToExpect";
import EventDetails from "./components/EventDetails";
import AboutDCH from "./components/AboutDCH";
import RegistrationCTA from "./components/RegistrationCTA";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Speakers />
        <WhatToExpect />

        <section id="details" className="bg-white py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-5 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
            <EventDetails />
            <AboutDCH />
          </div>
        </section>

        <RegistrationCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
