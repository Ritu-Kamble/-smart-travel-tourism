import { useParams, Link } from "react-router-dom";
import destinationDetails from "../data/destinationDetails";

function DestinationDetails() {

    // URL madhun ID ghenar
    const { id } = useParams();

    // ID nusar destination shodhnar
    const destination = destinationDetails.find(
        (item) => item.id === id
    );

    // Invalid ID check
    if (!destination) {
        return (
            <div className="page">
                <h1>Destination Not Found ❌</h1>

                <p>Sorry! This destination does not exist.</p>

                <Link to="/destinations">
                    Back to Destinations
                </Link>
            </div>
        );
    }

    return (
        <div className="page">

            <h1>{destination.name} 🌍</h1>

            <h2>Description</h2>
            <p>{destination.description}</p>

            <h2>Top Attractions</h2>

            <ul>
                {destination.attractions.map((place, index) => (
                    <li key={index}>{place}</li>
                ))}
            </ul>

            <h2>Best Time to Visit</h2>
            <p>{destination.bestTime}</p>

            <h2>Estimated Budget</h2>
            <p>{destination.budget}</p>

            <h2>Travel Information</h2>
            <p>{destination.travelInfo}</p>

            <Link to="/destinations">
                Back to Destinations
            </Link>

        </div>
    );
}

export default DestinationDetails;