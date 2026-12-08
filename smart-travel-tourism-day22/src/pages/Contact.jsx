
function Contact() {
    return (
        <div className="page">
            <h1>Travel Inquiry ✈️</h1>

            <form className="contact-form"
                onSubmit={(e) => {
                    e.preventDefault();
                    alert("Inquiry Submitted Successfully!");
                }}>

                <input type="text"
                    placeholder="Enter Your Name" required />

                <input type="email"
                    placeholder="Enter Your Email" required />

                <input type="tel"
                    placeholder="Enter Phone Number" required />

                <textarea
                    placeholder="Enter Your Message"
                    required
                />

                <button type="submit">Submit Inquiry</button>

            </form>
        </div>
    );
}

export default Contact;
