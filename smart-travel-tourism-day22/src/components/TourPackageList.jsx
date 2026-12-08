
import TourPackageCard from "./TourPackageCard";

function TourPackageList({ packages }) {
    return (
        <div className="package-grid">

            {packages.map((tour) => (
                <TourPackageCard
                    key={tour.id}
                    tour={tour}
                />
            ))}

        </div>
    );
}

export default TourPackageList;
