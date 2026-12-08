
import React, { useState } from "react";
import "./TravelInquiryForm.css";

function TravelInquiryForm() {

    // 1. Form Data
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        destination: "",
        travelDate: "",
        travelers: "1",
        message: ""
    });

    // 2. Error Messages
    const [errors, setErrors] = useState({});

    // 3. Success Message
    const [success, setSuccess] = useState("");

    // 4. Handle Input Changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });

        setErrors({
            ...errors,
            [name]: ""
        });

        setSuccess("");
    };

    // 5. Form Validation
    const validateForm = () => {

        let newErrors = {};

        // Name Validation
        if (!formData.name.trim()) {
            newErrors.name = "Please enter your name.";
        }
        else if (!/^[a-zA-Z ]+$/.test(formData.name.trim())) {
            newErrors.name = "Name should contain only letters.";
        }

        // Email Validation
        if (!formData.email.trim()) {
            newErrors.email = "Please enter your email.";
        }
        else if (
            !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(
                formData.email.trim()
            )
        ) {
            newErrors.email = "Please enter a valid email address.";
        }

        // Destination Validation
        if (!formData.destination) {
            newErrors.destination = "Please select a destination.";
        }

        // Travel Date Validation
        if (!formData.travelDate) {
            newErrors.travelDate = "Please select travel date.";
        }
        else {
            const selectedDate = new Date(
                formData.travelDate + "T00:00:00"
            );

            const today = new Date();
            today.setHours(0, 0, 0, 0);

            if (selectedDate < today) {
                newErrors.travelDate = "Please select a future date.";
            }
        }

        // Travelers Validation
        if (
            !formData.travelers ||
            !Number.isInteger(Number(formData.travelers)) ||
            Number(formData.travelers) < 1
        ) {
            newErrors.travelers =
                "Please enter at least one traveler.";
        }

        // Message Validation
        if (!formData.message.trim()) {
            newErrors.message = "Please enter your message.";
        }
        else if (formData.message.trim().length < 10) {
            newErrors.message =
                "Message must contain at least 10 characters.";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    // 6. Handle Submit
    const handleSubmit = (e) => {

        e.preventDefault();

        setSuccess("");

        if (validateForm()) {

            setSuccess(
                "Your travel inquiry has been submitted successfully!"
            );

            console.log("Submitted Form Data:", formData);

        }
    };

    // 7. UI
    return (
        <div className="inquiry-container">

            <h1>Travel Inquiry Form</h1>

            <p>Plan your dream trip with us!</p>

            <form onSubmit={handleSubmit} noValidate>

                {/* Name */}
                <label>Full Name</label>

                <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                />

                {errors.name && (
                    <span>{errors.name}</span>
                )}


                {/* Email */}
                <label>Email Address</label>

                <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                />

                {errors.email && (
                    <span>{errors.email}</span>
                )}


                {/* Destination */}
                <label>Destination</label>

                <select
                    name="destination"
                    value={formData.destination}
                    onChange={handleChange}
                >

                    <option value="">Select Destination</option>
                    <option value="Goa">Goa</option>
                    <option value="Manali">Manali</option>
                    <option value="Kashmir">Kashmir</option>
                    <option value="Kerala">Kerala</option>
                    <option value="Mumbai">Mumbai</option>

                </select>

                {errors.destination && (
                    <span>{errors.destination}</span>
                )}


                {/* Travel Date */}
                <label>Travel Date</label>

                <input
                    type="date"
                    name="travelDate"
                    min={new Date().toLocaleDateString("en-CA")}
                    value={formData.travelDate}
                    onChange={handleChange}
                />

                {errors.travelDate && (
                    <span>{errors.travelDate}</span>
                )}


                {/* Number of Travelers */}
                <label>Number of Travelers</label>

                <input
                    type="number"
                    name="travelers"
                    min="1"
                    step="1"
                    value={formData.travelers}
                    onChange={handleChange}
                />

                {errors.travelers && (
                    <span>{errors.travelers}</span>
                )}


                {/* Message */}
                <label>Message</label>

                <textarea
                    name="message"
                    placeholder="Enter your travel requirements (minimum 10 characters)"
                    value={formData.message}
                    onChange={handleChange}
                />

                {errors.message && (
                    <span>{errors.message}</span>
                )}


                {/* Submit Button */}
                <button type="submit">
                    Submit Inquiry
                </button>


                {/* Success Message */}
                {success && (
                    <div className="success-message">
                        {success}
                    </div>
                )}

            </form>

        </div>
    );
}

export default TravelInquiryForm;
