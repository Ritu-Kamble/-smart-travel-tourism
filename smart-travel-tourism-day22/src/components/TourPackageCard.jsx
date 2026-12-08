
function TourPackageCard({ tour }) {
    return (
        <div className="package-card">

            <div className="package-content">

                <h2>{tour.title}</h2>

                <p>📍 Destination: {tour.destination}</p>

                <p>🕒 Duration: {tour.duration}</p>

                <p>{tour.description}</p>

                <h3>Price: ₹{tour.price}</h3>

                <button className="book-btn">
                    Book Package
                </button>

            </div>

        </div>
    );
}

export default TourPackageCard;
