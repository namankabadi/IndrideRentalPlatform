package com.teks.naman.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.Date;
import java.util.UUID;

@Document(collection = "Booking")
public class Booking {
    @Id
    private String id;
    private String vehicleId;
    private String userId;
    private Date pickupDate;
    private Date dropoffDate;
    private double amount;
    private String status;
    private String ownerId;

    public Booking() {
        this.id = UUID.randomUUID().toString();
    }

    public Booking(String vehicleId, String userId, Date pickupDate, Date dropoffDate, double amount, String status) {
        this.id = UUID.randomUUID().toString();
        this.vehicleId = vehicleId;
        this.userId = userId;
        this.pickupDate = pickupDate;
        this.dropoffDate = dropoffDate;
        this.amount = amount;
        this.status = status;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getVehicleId() {
        return vehicleId;
    }

    public void setVehicleId(String vehicleId) {
        this.vehicleId = vehicleId;
    }

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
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

    public double getAmount() {
        return amount;
    }

    public void setAmount(double amount) {
        this.amount = amount;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getOwnerId() { return ownerId; }
    public void setOwnerId(String ownerId) { this.ownerId = ownerId; }

    @Override
    public String toString() {
        return "Booking [id=" + id + ", vehicleId=" + vehicleId + ", userId=" + userId + ", pickupDate=" + pickupDate
                + ", dropoffDate=" + dropoffDate + ", amount=" + amount + ", status=" + status + "]";
    }
}
