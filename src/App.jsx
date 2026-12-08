
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Packages from "./pages/Packages";
import Favorites from "./pages/Favorites";
import Contact from "./pages/Contact";
import Destinations from "./pages/Destinations";
import DestinationDetails from "./pages/DestinationDetails";
import About from "./pages/About";

import TravelInquiryForm from "./Day24/TravelInquiryForm";

function App() {
  return (
    <>
      <Header />

      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* Destinations Page */}
        <Route
          path="/destinations"
          element={<Destinations />}
        />

        {/* Dynamic Destination Details */}
        <Route
          path="/destinations/:id"
          element={<DestinationDetails />}
        />

        {/* Packages Page */}
        <Route
          path="/packages"
          element={<Packages />}
        />

        {/* Favorites Page */}
        <Route
          path="/favorites"
          element={<Favorites />}
        />

        {/* Contact Page */}
        <Route
          path="/contact"
          element={<Contact />}
        />

        {/* Travel Inquiry Form - Day 24 */}
        <Route
          path="/inquiry"
          element={<TravelInquiryForm />}
        />

        {/* About Page */}
        <Route
          path="/about"
          element={<About />}
        />

        {/* 404 Not Found */}
        <Route
          path="*"
          element={<h1>404 - Page Not Found</h1>}
        />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
