
import destinations from "../data/destinations.json";
import { useFavorites } from "../context/FavoritesContext";

function Destinations() {

    const { favorites, toggleFavorite } = useFavorites();

    return (
        <div className="page">

            <h1>Explore Destinations 🌍</h1>

            {destinations.length === 0 ? (
                <p className="empty-message">
                    No destinations available at the moment.
                </p>
            ) : (
                <div className="destination-container">

                    {destinations.map((destination) => {

                        const isFavorite = favorites.includes(destination.id);

                        return (
                            <div
                                className="destination-card"
                                key={destination.id}
                            >

                                <img
                                    src={destination.image}
                                    alt={destination.name}
                                />

                                <h2>{destination.name}</h2>

                                <p>{destination.country}</p>

                                <p>{destination.description}</p>

                                <p>
                                    <strong>Duration:</strong> {destination.days} Days
                                </p>

                                <p>
                                    <strong>Price:</strong> ₹{destination.price}
                                </p>

                                <button
                                    className="favorite-btn"
                                    onClick={() => toggleFavorite(destination.id)}
                                >
                                    {isFavorite
                                        ? "❤️ Remove Favorite"
                                        : "🤍 Add to Favorites"}
                                </button>

                            </div>
                        );
                    })}

                </div>
            )}

        </div>
    );
}

export default Destinations;
