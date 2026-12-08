
import "./App.css";

import Header from "./components/Header";
import Footer from "./components/Footer";

import destinations from "./data/destinations";
import packages from "./data/packages";

import DestinationList from "./components/DestinationList";
import TourPackageList from "./components/TourPackageList";

function App() {
  return (
    <div className="app">

      {/* Header */}
      <Header />

      <main>

        {/* Hero Section */}
        <section className="hero">
          <h1>Smart Travel & Tourism</h1>
          <p>
            Explore beautiful destinations and plan your next trip.
          </p>
        </section>

        {/* Destination Section */}
        <section className="destination-section">

          <h1>Popular Destinations</h1>

          <p className="section-description">
            Discover beautiful places across India.
          </p>

          <DestinationList destinations={destinations} />

        </section>

        {/* Tour Package Section */}
        <section className="package-section">

          <h1>Tour Packages</h1>

          <p className="section-description">
            Choose your favourite travel package.
          </p>

          <TourPackageList packages={packages} />

        </section>

      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}

export default App;
