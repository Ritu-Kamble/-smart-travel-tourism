
import { Link } from "react-router-dom";

function Header() {
    return (
        <header className="header">

            <h2>TravelWorld 🌍</h2>

            <nav>
                <Link to="/">Home</Link>

                <Link to="/destinations">Destinations</Link>

                <Link to="/packages">Packages</Link>

                <Link to="/favorites">Favorites</Link>

                <Link to="/about">About</Link>

                <Link to="/contact">Contact</Link>
            </nav>

        </header>
    );
}

export default Header;
