
import { useLocation } from "react-router-dom";

function Contact() {

    const location = useLocation();

    const selectedPackage = location.state?.packageName || "";

    return (
        <div className="page">

            <h1>Travel Inquiry ✈️</h1>

            <form
                className="contact-form"
                onSubmit={(e) => {
                    e.preventDefault();
                    alert("Booking Inquiry Submitted Successfully!");
                }}
            >

                <input
                    type="text"
                    placeholder="Enter Your Name"
                    required
                />

                <input
                    type="email"
                    placeholder="Enter Your Email"
                    required
                />

                <input
                    type="tel"
                    placeholder="Enter Phone Number"
                    required
                />

                <input
                    type="text"
                    placeholder="Selected Tour Package"
                    value={selectedPackage}
                    readOnly
                />

                <input
                    type="date"
                    required
                />

                <input
                    type="number"
                    placeholder="Number of Travelers"
                    min="1"
                    required
                />

                <textarea
                    placeholder="Enter Your Message"
                    required
                />

                <button type="submit">
                    Submit Booking Inquiry
                </button>

            </form>

        </div>
    );
}

export default Contact;
