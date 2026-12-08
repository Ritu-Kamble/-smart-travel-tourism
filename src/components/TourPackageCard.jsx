
function TourPackageCard({ packageData, onViewDetails, onBookNow }) {
    return (
        <div className="tour-package-card">

            <div className="package-badge">
                Popular Package
            </div>

            <h2>{packageData.name}</h2>

            <p>
                📍 {packageData.destination}
            </p>

            <p>
                🗓️ {packageData.duration}
            </p>

            <h3>
                ₹{packageData.price.toLocaleString("en-IN")}
            </h3>

            <h4>Highlights</h4>

            <ul>
                {packageData.highlights.map((highlight, index) => (
                    <li key={index}>
                        {highlight}
                    </li>
                ))}
            </ul>

            <button
                className="package-details-btn"
                onClick={() => onViewDetails(packageData)}
            >
                View Details
            </button>

            <button
                className="book-now-btn"
                onClick={() => onBookNow?.(packageData)}
            >
                Book Now
            </button>

        </div>
    );
}

export default TourPackageCard;
