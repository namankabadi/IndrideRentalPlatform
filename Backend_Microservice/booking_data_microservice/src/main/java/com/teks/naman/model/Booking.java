package com.teks.naman.model;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.UUID;

@Document(collection = "bookings")
public class Booking {

    @Id
    private String id = UUID.randomUUID().toString();
    private String vehicleId;
    private String ownerId;
    private String customerId;
    private LocalDateTime pickupDate;
    private LocalDateTime dropoffDate;
    private double amount;
    private String status;
    private String paymentStatus;

    // Getters and Setters
}
