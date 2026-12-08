
import { useFavorites } from "../context/FavoritesContext";
import destinations from "../data/destinations.json";

function Favorites() {

    const { favorites, toggleFavorite } = useFavorites();

    const favoriteDestinations = destinations.filter((destination) =>
        favorites.includes(destination.id)
    );

    return (
        <div className="page">

            <h1>My Favorite Places ❤️</h1>

            {favoriteDestinations.length === 0 ? (

                <div className="empty-favorites">

                    <h2>No Favorites Yet 😔</h2>

                    <p>
                        You haven't added any destinations to your
                        favorites yet.
                    </p>

                    <p>
                        Explore destinations and add your favorite places!
                    </p>

                </div>

            ) : (

                <div className="destination-container">

                    {favoriteDestinations.map((destination) => (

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
                                ❤️ Remove Favorite
                            </button>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
}

export default Favorites;

