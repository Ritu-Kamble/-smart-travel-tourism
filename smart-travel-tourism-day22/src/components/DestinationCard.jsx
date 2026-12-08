function DestinationCard({ destination }) {
    return (
        <div className="destination-card">
            <img
                src={destination.image}
                alt={destination.name}
                className="destination-image"
            />

            <div className="destination-content">
                <h2>{destination.name}</h2>

                <p>📍 {destination.location}</p>

                <p>{destination.description}</p>

                <h3>Estimated Price: ₹{destination.price}</h3>

                <button>Explore Now</button>
            </div>
        </div>
    );
}

export default DestinationCard;