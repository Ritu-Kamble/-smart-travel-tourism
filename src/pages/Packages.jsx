
import { useNavigate } from "react-router-dom";
import packages from "../data/packages";
import TourPackageList from "../components/TourPackageList";

function Packages() {
    const navigate = useNavigate();

    const handleBookNow = (selectedPackage) => {
        navigate("/contact", {
            state: {
                packageName: selectedPackage.name
            }
        });
    };

    return (
        <div className="packages-page">
            <h1>Explore Our Tour Packages 🌍</h1>

            <TourPackageList
                packages={packages}
                onBookNow={handleBookNow}
            />
        </div>
    );
}

export default Packages;
