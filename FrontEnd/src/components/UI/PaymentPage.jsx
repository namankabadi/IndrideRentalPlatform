import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import WalletComponent from "./WalletComponent";
import "../../styles/PaymentPage.css";

const PaymentPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { bookingId, vehicle, userEmail } = location.state || {};
    const [bookingData, setBookingData] = useState(null);
    const [showWallet, setShowWallet] = useState(false);
    const [paymentProcessed, setPaymentProcessed] = useState(false);
    const [paymentId, setPaymentId] = useState("");

    useEffect(() => {
        if (!bookingId) return;
        const fetchBookingData = async () => {
            try {
                const response = await axios.get(`http://localhost:8080/api/v1/bookings/${bookingId}`);
                setBookingData(response.data);
            } catch (error) {
                console.error("Error fetching booking data:", error);
            }
        };
        fetchBookingData();
    }, [bookingId]);

    const handlePayNowClick = async () => {
        if (!paymentProcessed) {
            try {
                const response = await axios.get("http://localhost:8080/api/v1/payment-details/generate-payment-id");
                setPaymentId(response.data);
                setShowWallet(true);
            } catch (error) {
                console.error("Error generating payment ID:", error);
            }
        } else {
            alert("Payment has already been processed.");
        }
    };

    const handlePaymentSuccess = async () => {
        setPaymentProcessed(true);
        setShowWallet(false);
        alert("Payment Successful!");

        const paymentDetails = {
            paymentId,
            paymentStatus: "successful",
            bookingId: bookingData.id,
            customerId: userEmail,  // Set userEmail as customerId
            ownerId: bookingData.ownerId || vehicle.ownerId || "",
            vehicleId: bookingData.vehicleId,
            vehicleModel: vehicle.vehicleModel,
            pricePerHour: vehicle.pricePerHour,
            totalAmountPaid: bookingData.amount,
            pickupDate: bookingData.pickupDate,
            dropoffDate: bookingData.dropoffDate
        };

        try {
            await axios.post("http://localhost:8080/api/v1/payment-details", paymentDetails);
            await axios.patch(`http://localhost:8080/api/v1/bookings/${bookingData.id}/status?status=CONFIRMED`);
            navigate("/view-booking", { state: { paymentDetails } });
        } catch (error) {
            console.error("Error saving payment details:", error);
        }
    };

    if (!bookingId || !vehicle) {
        return <div className="loading-message">No booking or vehicle information was provided.</div>;
    }

    if (!bookingData) {
        return <div className="loading-message">Loading, please wait...</div>;
    }

    return (
        <div className="payment-page">
            <hr></hr>
            <b><h2>Payment Information</h2></b>
            <hr></hr>
            <div className="vehicle-details">
                <p><b>Vehicle Brand: {vehicle.vehicleBrand}</b></p>
                <p><b>Vehicle Model: {vehicle.vehicleModel}</b></p>
                <p><b>Payment Id: {paymentId}</b></p>
                <p><b>Price Per Hour: Rs {vehicle.pricePerHour}</b></p>
                <p><b>Vehicle Code: {vehicle.vehicleCode}</b></p>
                <p><b>User Email: {userEmail}</b></p>
            </div>
            <div className="booking-details">
                <p><b>Pickup Date and Time: {new Date(bookingData.pickupDate).toLocaleString()}</b></p>
                <p><b>Dropoff Date and Time: {new Date(bookingData.dropoffDate).toLocaleString()}</b></p>
                <h2><b>Total Amount to be Paid: Rs {bookingData.amount.toFixed(2)}</b></h2>
            </div>
            <button className="edit-button" onClick={handlePayNowClick}>Pay Now</button><br></br><br></br><hr></hr>
            {showWallet && (
                <WalletComponent
                    amountToDeduct={bookingData.amount}
                    onPaymentSuccess={handlePaymentSuccess}
                />
            )}
        </div>
    );
};

export default PaymentPage;
