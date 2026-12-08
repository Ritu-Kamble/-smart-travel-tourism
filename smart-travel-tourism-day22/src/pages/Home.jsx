
function Home() {
    return (
        <div className="home">

            <section className="hero">

                <h1>Explore The World 🌍</h1>

                <p>
                    Discover beautiful destinations
                    and plan your next adventure.
                </p>

                <button>
                    Explore Destinations
                </button>

            </section>

            <section className="destinations">

                <h2>Popular Destinations</h2>

                <div className="destination-container">

                    <div className="destination-card">
                        <h3>Goa 🏖️</h3>
                        <p>Explore beautiful beaches.</p>
                    </div>

                    <div className="destination-card">
                        <h3>Manali 🏔️</h3>
                        <p>Enjoy beautiful mountains.</p>
                    </div>

                    <div className="destination-card">
                        <h3>Kerala 🌴</h3>
                        <p>Discover natural beauty.</p>
                    </div>

                </div>

            </section>

        </div>
    );
}

export default Home;
