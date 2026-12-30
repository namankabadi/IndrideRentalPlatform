import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import "../../styles/ViewBookingPage.css";

const ViewBookingPage = () => {
    const location = useLocation();
    const { paymentDetails } = location.state || {};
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

    if (!paymentDetails) {
        return <div className="view-booking-page">No booking or payment details were provided.</div>;
    }

    return (
        <div className="view-booking-page">
            <hr></hr>
            <h2><b>Booking and Payment Details</b></h2>
            <hr></hr>
            <div className="payment-details">
                {authenticated && <p><b>User Email: {userEmail}</b></p>} {/* Display user email */}
                <p><b>Payment ID: {paymentDetails.paymentId}</b></p>
                <p><b>Payment Status: {paymentDetails.paymentStatus}</b></p>
                <p><b>Booking ID: {paymentDetails.bookingId}</b></p>
                <p><b>Customer ID: {paymentDetails.customerId}</b></p> {/* Display customerId */}
                {/* <p><b>Owner ID: {paymentDetails.ownerId}</b></p> */}
                <p><b>Vehicle ID: {paymentDetails.vehicleId}</b></p>
                <p><b>Vehicle Model: {paymentDetails.vehicleModel}</b></p>
                <p><b>Price Per Hour: Rs {paymentDetails.pricePerHour}</b></p>
                <p><b>Total Amount Paid: Rs {Number(paymentDetails.totalAmountPaid || 0).toFixed(2)}</b></p>
                <p><b>Pickup Date and Time: {new Date(paymentDetails.pickupDate).toLocaleString()}</b></p>
                <p><b>Dropoff Date and Time: {new Date(paymentDetails.dropoffDate).toLocaleString()}</b></p>
            </div>
        </div>
    );
};

export default ViewBookingPage;
