
import { useState } from "react";
import TourPackageCard from "./TourPackageCard";

function TourPackageList({ packages, onBookNow }) {

    const [maxPrice, setMaxPrice] = useState("all");
    const [duration, setDuration] = useState("all");
    const [sortOrder, setSortOrder] = useState("default");

    const [selectedPackage, setSelectedPackage] = useState(null);

    // Filter packages
    const filteredPackages = packages.filter((tour) => {

        const priceMatch =
            maxPrice === "all" || tour.price <= Number(maxPrice);

        const durationMatch =
            duration === "all" || tour.days === Number(duration);

        return priceMatch && durationMatch;
    });

    // Sort packages
    const sortedPackages = [...filteredPackages].sort((a, b) => {

        if (sortOrder === "low-high") {
            return a.price - b.price;
        }

        if (sortOrder === "high-low") {
            return b.price - a.price;
        }

        return 0;
    });

    // Clear filters
    function clearFilters() {
        setMaxPrice("all");
        setDuration("all");
        setSortOrder("default");
    }

    // View details
    function handleViewDetails(tour) {
        setSelectedPackage(tour);
    }

    // Close details
    function handleCloseDetails() {
        setSelectedPackage(null);
    }

    return (
        <section className="tour-packages-section">

            <h1>Explore Tour Packages 🌍</h1>

            <p className="package-subtitle">
                Choose your dream destination and enjoy your journey.
            </p>

            {/* Filter Section */}
            <div className="package-filter-section">

                <div className="filter-box">
                    <label>Maximum Price</label>

                    <select
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value)}
                    >
                        <option value="all">All Prices</option>
                        <option value="15000">Under ₹15,000</option>
                        <option value="20000">Under ₹20,000</option>
                        <option value="25000">Under ₹25,000</option>
                    </select>
                </div>

                <div className="filter-box">
                    <label>Trip Duration</label>

                    <select
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                    >
                        <option value="all">All Durations</option>
                        <option value="3">3 Days</option>
                        <option value="4">4 Days</option>
                        <option value="5">5 Days</option>
                        <option value="6">6 Days</option>
                    </select>
                </div>

                <div className="filter-box">
                    <label>Sort by Price</label>

                    <select
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value)}
                    >
                        <option value="default">Default Order</option>
                        <option value="low-high">Price: Low to High</option>
                        <option value="high-low">Price: High to Low</option>
                    </select>
                </div>

                <button
                    className="clear-filter-btn"
                    onClick={clearFilters}
                >
                    Clear Filters
                </button>

            </div>

            <p className="package-count">
                Packages Found: {sortedPackages.length}
            </p>

            {/* Package Details */}
            {selectedPackage && (
                <div className="package-details-panel">

                    <button
                        className="close-details-btn"
                        onClick={handleCloseDetails}
                    >
                        ✕ Close
                    </button>

                    <h2>{selectedPackage.name}</h2>

                    <p>📍 Destination: {selectedPackage.destination}</p>

                    <p>🗓️ Duration: {selectedPackage.duration}</p>

                    <h3>
                        Price: ₹{selectedPackage.price.toLocaleString("en-IN")}
                    </h3>

                    <p>{selectedPackage.description}</p>

                    <h3>Package Highlights</h3>

                    <ul>
                        {selectedPackage.highlights.map((highlight, index) => (
                            <li key={index}>{highlight}</li>
                        ))}
                    </ul>

                    <button
                        className="book-now-btn"
                        onClick={() => onBookNow?.(selectedPackage)}
                    >
                        Book Now
                    </button>

                </div>
            )}

            {/* Package Cards */}
            {sortedPackages.length > 0 ? (

                <div className="tour-package-container">

                    {sortedPackages.map((tour) => (
                        <TourPackageCard
                            key={tour.id}
                            packageData={tour}
                            onViewDetails={handleViewDetails}
                            onBookNow={onBookNow}
                        />
                    ))}

                </div>

            ) : (

                <div className="no-packages-message">

                    <h2>No Packages Found 😔</h2>

                    <p>
                        Please change your price or duration filters.
                    </p>

                    <button
                        onClick={clearFilters}
                        className="clear-filter-btn"
                    >
                        Reset Filters
                    </button>

                </div>

            )}

        </section>
    );
}

export default TourPackageList;
