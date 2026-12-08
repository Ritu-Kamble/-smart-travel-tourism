
import { Link } from "react-router-dom";
import destinations from "../data/destinations.json";
import packages from "../data/packages.js";

import "./Home.css";

function Home() {
    return (
        <div className="home">

            {/* Hero Section */}
            <section className="hero">

                <h1>Explore The World 🌍</h1>

                <p>
                    Discover beautiful destinations
                    and plan your next adventure.
                </p>

                <Link to="/destinations">
                    <button>
                        Explore Destinations
                    </button>
                </Link>

            </section>


            {/* Summary Section */}
            <section className="summary-section">

                <div className="summary-card">
                    <h2>{destinations.length}</h2>
                    <p>Total Destinations</p>
                </div>

                <div className="summary-card">
                    <h2>{packages.length}</h2>
                    <p>Available Packages</p>
                </div>

            </section>


            {/* Popular Destinations */}
            <section className="destinations">

                <h2>Popular Destinations 🌴</h2>

                <div className="destination-container">

                    {destinations.map((place) => (

                        <div
                            className="destination-card"
                            key={place.id}
                        >

                            <img
                                src={place.image}
                                alt={place.name}
                            />

                            <div className="card-content">

                                <h3>{place.name}</h3>

                                <p>📍 {place.country}</p>

                                <p>{place.description}</p>

                                <p>Duration: {place.days} Days</p>

                                <h4>₹{place.price.toLocaleString("en-IN")}</h4>

                                <Link to={`/destinations/${place.id}`}>
                                    <button>View Details</button>
                                </Link>

                            </div>

                        </div>

                    ))}

                </div>

            </section>


            {/* Popular Tour Packages */}
            <section className="packages-section">

                <h2>Popular Tour Packages 🎒</h2>

                <div className="packages-container">

                    {packages.map((item) => (

                        <div
                            className="package-card"
                            key={item.id}
                        >

                            <h3>{item.name}</h3>

                            <p>📍 {item.destination}</p>

                            <p>Duration: {item.duration}</p>

                            <h4>
                                ₹{item.price.toLocaleString("en-IN")}
                            </h4>

                            <h4>Highlights:</h4>

                            <ul>
                                {item.highlights.map((highlight, index) => (
                                    <li key={index}>{highlight}</li>
                                ))}
                            </ul>

                            <Link to="/packages">
                                <button>Explore Package</button>
                            </Link>

                        </div>

                    ))}

                </div>

            </section>

        </div>
    );
}

export default Home;
