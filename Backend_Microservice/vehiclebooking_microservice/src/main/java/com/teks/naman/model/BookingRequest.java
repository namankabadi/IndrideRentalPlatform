package com.teks.naman.model;

import java.util.UUID;

import org.springframework.data.annotation.Id;

public class BookingRequest {
	@Id
    private String bookingId;
    private String customerId;
    private String ownerId;
    private String vehicleId;
    private String pickupDateTime;
    private String dropoffDateTime;
    private String pricePerHour;

    public BookingRequest(String customerId, String ownerId, String vehicleId, String pickupDateTime,
                          String dropoffDateTime, String pricePerHour) {
        this.bookingId = UUID.randomUUID().toString();
        this.customerId = customerId;
        this.ownerId = ownerId;
        this.vehicleId = vehicleId;
        this.pickupDateTime = pickupDateTime;
        this.dropoffDateTime = dropoffDateTime;
        this.pricePerHour = pricePerHour;
    }

    public String getBookingId() {
        return bookingId;
    }

    public String getCustomerId() {
        return customerId;
    }

    public void setCustomerId(String customerId) {
        this.customerId = customerId;
    }

    public String getOwnerId() {
        return ownerId;
    }

    public void setOwnerId(String ownerId) {
        this.ownerId = ownerId;
    }

    public String getVehicleId() {
        return vehicleId;
    }

    public void setVehicleId(String vehicleId) {
        this.vehicleId = vehicleId;
    }

    public String getPickupDateTime() {
        return pickupDateTime;
    }

    public void setPickupDateTime(String pickupDateTime) {
        this.pickupDateTime = pickupDateTime;
    }

    public String getDropoffDateTime() {
        return dropoffDateTime;
    }

    public void setDropoffDateTime(String dropoffDateTime) {
        this.dropoffDateTime = dropoffDateTime;
    }

    public String getPricePerHour() {
        return pricePerHour;
    }

    public void setPricePerHour(String pricePerHour) {
        this.pricePerHour = pricePerHour;
    }

    @Override
    public String toString() {
        return "BookingRequest [bookingId=" + bookingId + ", customerId=" + customerId + ", ownerId=" + ownerId
                + ", vehicleId=" + vehicleId + ", pickupDateTime=" + pickupDateTime + ", dropoffDateTime=" + dropoffDateTime
                + ", pricePerHour=" + pricePerHour + "]";
    }
}
