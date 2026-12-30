import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "../../styles/BookingPage.css";

const BookingPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { vehicle } = location.state || {};
    const [pickupDate, setPickupDate] = useState("");
    const [dropoffDate, setDropoffDate] = useState("");
    const [totalAmount, setTotalAmount] = useState(0);
    const [discountedAmount, setDiscountedAmount] = useState(0);
    const [errors, setErrors] = useState({});
    const [bookingId, setBookingId] = useState("");
    const [userEmail, setUserEmail] = useState(""); // State to store user email
    const [authenticated, setAuthenticated] = useState(false); // State to check authentication status

    useEffect(() => {
        // Function to fetch user details if token exists
        const fetchUserDetails = async () => {
            const token = localStorage.getItem("token"); // Assuming token is stored in localStorage
            if (token) {
                try {
                    const response = await axios.get("http://localhost:8080/api/v1/users/customerProfile", {
                        headers: {
                            Authorization: 'Bearer ' + token
                        }
                    });
                    setUserEmail(response.data.emailId); // Set user email from response
                    setAuthenticated(true); // Set authenticated state to true
                } catch (error) {
                    console.error("Error fetching user details:", error);
                    setAuthenticated(false); // Set authenticated state to false if error occurs
                }
            }
        };

        fetchUserDetails(); // Fetch user details on component mount
    }, []);

    useEffect(() => {
        const validateForm = () => {
            let valid = true;
            const newErrors = {};

            const currentDateTime = new Date();
            const pickupDateTime = new Date(pickupDate);
            if (!pickupDate || pickupDateTime <= currentDateTime) {
                newErrors.pickupDateTime = "Invalid pickup date or time";
                valid = false;
            }

            const dropoffDateTime = new Date(dropoffDate);
            if (!dropoffDate || dropoffDateTime <= pickupDateTime) {
                newErrors.dropoffDateTime = "Invalid dropoff date or time";
                valid = false;
            }

            const diffInMinutes = Math.abs(dropoffDateTime - pickupDateTime) / (1000 * 60);
            if (diffInMinutes < 30) {
                newErrors.duration = "Duration should be at least 30 minutes";
                valid = false;
            }

            setErrors(newErrors);
            return valid;
        };

        if (pickupDate && dropoffDate) {
            const isValid = validateForm();
            if (isValid) {
                const hours = (new Date(dropoffDate) - new Date(pickupDate)) / (1000 * 60 * 60);
                if (!vehicle) {
                    setTotalAmount(0);
                    setDiscountedAmount(0);
                    return;
                }
                const calculatedTotalAmount = hours * vehicle.pricePerHour;
                let discountRate = 0;
                if (hours > 40) discountRate = 0.40;
                else if (hours > 20) discountRate = 0.20;
                else if (hours > 6) discountRate = 0.10;
                const calculatedDiscountedAmount = calculatedTotalAmount * (1 - discountRate);
                setTotalAmount(calculatedTotalAmount);
                setDiscountedAmount(calculatedDiscountedAmount);
            } else {
                setTotalAmount(0);
                setDiscountedAmount(0);
            }
        }
    }, [pickupDate, dropoffDate, vehicle]);

    const handleBooking = async () => {
        if (!vehicle) {
            setErrors({ vehicle: "Vehicle information is missing" });
            return;
        }
        if (!pickupDate || !dropoffDate) {
            setErrors({ pickupDateTime: "Pickup date and time are required" });
            return;
        }

        if (Object.keys(errors).length === 0) {
            const bookingData = {
                vehicleId: vehicle.vehicleCode,
                userId: userEmail, // Use userEmail directly as userId
                pickupDate,
                dropoffDate,
                amount: discountedAmount, // Send discounted amount for booking
                status: "pending"
            };
            try {
                const response = await axios.post("http://localhost:8080/api/v1/bookings", bookingData);
                const booking = response.data;
                setBookingId(booking.id); // Set the booking ID state
                navigate("/payment", { state: { bookingId: booking.id, vehicle, userEmail } }); // Pass userEmail to payment page
            } catch (error) {
                console.error("Error creating booking:", error);
            }
        }
    };

    // Calculate final amount to be paid
    const finalAmountToBePaid = discountedAmount || totalAmount;

    if (!vehicle) {
        return <div className="booking-page">No vehicle information was provided.</div>;
    }

    return (
        <div className="booking-page">
            <hr />
            <h2><b>Booking Information</b></h2>
            <hr />
            <div className="vehicle-details">
                <p><b>Vehicle Brand: {vehicle.vehicleBrand}</b></p>
                <p><b>Vehicle Model: {vehicle.vehicleModel}</b></p>
                <p><b>Price Per Hour: Rs {vehicle.pricePerHour}</b></p>
                <p><b>Vehicle Code: {vehicle.vehicleCode}</b></p>
                {bookingId && <p><b>Booking Id: {bookingId} </b></p>}
                {authenticated && <p><b>User Email: {userEmail} {console.log(userEmail)}</b></p>}
            </div>
            <div className="booking-form">
                <label>
                    <b>Pickup Date and Time:</b>
                    <input
                        type="datetime-local"
                        value={pickupDate}
                        onChange={(e) => setPickupDate(e.target.value)}
                        required
                    />
                </label>
                {errors.pickupDateTime && <p className="error-message">{errors.pickupDateTime}</p>}
                <label>
                    <b>Dropoff Date and Time:</b>
                    <input
                        type="datetime-local"
                        value={dropoffDate}
                        onChange={(e) => setDropoffDate(e.target.value)}
                        required
                    />
                </label>
                {errors.dropoffDateTime && <p className="error-message">{errors.dropoffDateTime}</p>}
                {errors.duration && <p className="error-message">{errors.duration}</p>}
                <div className="amount">
                    <p><b>Total Amount:</b> Rs {totalAmount.toFixed(2)}</p>
                    {discountedAmount !== 0 && // Display discounted amount only if there is a discount
                        <p><b>Discounted Amount:</b> Rs {discountedAmount.toFixed(2)}</p>}
                    <p><b>Final Amount to be Paid:</b> Rs {finalAmountToBePaid.toFixed(2)}</p>
                </div>
                <button className="edit-button" onClick={handleBooking}>Confirm Booking</button>
            </div>
        </div>
    );
};

export default BookingPage;
