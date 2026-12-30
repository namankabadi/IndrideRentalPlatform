package com.teks.naman.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.Date;
import java.util.UUID;

@Document(collection = "PaymentDetails")
public class PaymentDetails {
    @Id
    private String id;
    private String paymentId;
    private String paymentStatus;
    private String bookingId;
    private String customerId;
    private String ownerId;
    private String vehicleId;
    private String vehicleModel;
    private double pricePerHour;
    private double totalAmountPaid;
    private Date pickupDate;
    private Date dropoffDate;

    // Getters and setters

    public PaymentDetails() {
        this.paymentId = UUID.randomUUID().toString(); // Generate UUID for paymentId
    }

    public PaymentDetails(String paymentStatus, String bookingId, String customerId, String ownerId, String vehicleId, String vehicleModel, double pricePerHour, double totalAmountPaid, Date pickupDate, Date dropoffDate) {
        this(); // Call default constructor to generate paymentId
        this.paymentStatus = paymentStatus;
        this.bookingId = bookingId;
        this.customerId = customerId;
        this.ownerId = ownerId;
        this.vehicleId = vehicleId;
        this.vehicleModel = vehicleModel;
        this.pricePerHour = pricePerHour;
        this.totalAmountPaid = totalAmountPaid;
        this.pickupDate = pickupDate;
        this.dropoffDate = dropoffDate;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getPaymentId() {
        return paymentId;
    }

    public void setPaymentId(String paymentId) {
        this.paymentId = paymentId;
    }

    public String getPaymentStatus() {
        return paymentStatus;
    }

    public void setPaymentStatus(String paymentStatus) {
        this.paymentStatus = paymentStatus;
    }

    public String getBookingId() {
        return bookingId;
    }

    public void setBookingId(String bookingId) {
        this.bookingId = bookingId;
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

    public String getVehicleModel() {
        return vehicleModel;
    }

    public void setVehicleModel(String vehicleModel) {
        this.vehicleModel = vehicleModel;
    }

    public double getPricePerHour() {
        return pricePerHour;
    }

    public void setPricePerHour(double pricePerHour) {
        this.pricePerHour = pricePerHour;
    }

    public double getTotalAmountPaid() {
        return totalAmountPaid;
    }

    public void setTotalAmountPaid(double totalAmountPaid) {
        this.totalAmountPaid = totalAmountPaid;
    }

    public Date getPickupDate() {
        return pickupDate;
    }

    public void setPickupDate(Date pickupDate) {
        this.pickupDate = pickupDate;
    }

    public Date getDropoffDate() {
        return dropoffDate;
    }

    public void setDropoffDate(Date dropoffDate) {
        this.dropoffDate = dropoffDate;
    }

    @Override
    public String toString() {
        return "PaymentDetails{" +
                "id='" + id + '\'' +
                ", paymentId='" + paymentId + '\'' +
                ", paymentStatus='" + paymentStatus + '\'' +
                ", bookingId='" + bookingId + '\'' +
                ", customerId='" + customerId + '\'' +
                ", ownerId='" + ownerId + '\'' +
                ", vehicleId='" + vehicleId + '\'' +
                ", vehicleModel='" + vehicleModel + '\'' +
                ", pricePerHour=" + pricePerHour +
                ", totalAmountPaid=" + totalAmountPaid +
                ", pickupDate=" + pickupDate +
                ", dropoffDate=" + dropoffDate +
                '}';
    }
}
