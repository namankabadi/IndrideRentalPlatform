package com.teks.naman.service;

import com.teks.naman.model.Booking;
import com.teks.naman.repository.BookingRepository;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.client.RestTemplate;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private RestTemplate restTemplate;

    @Value("${VEHICLE_URI:http://localhost:8600}")
    private String vehicleUri;

    @Value("${NOTIFICATION_URI:http://localhost:8760}")
    private String notificationUri;

    public Booking createBooking(Booking booking) {
        if (booking.getPickupDate() == null || booking.getDropoffDate() == null || !booking.getDropoffDate().after(booking.getPickupDate())) {
            throw new IllegalArgumentException("Invalid pickup and dropoff dates");
        }
        for (Booking existing : bookingRepository.findByVehicleId(booking.getVehicleId())) {
            if (existing.getStatus() == null || "CANCELLED".equals(existing.getStatus()) || "REJECTED".equals(existing.getStatus()) || "COMPLETED".equals(existing.getStatus())) continue;
            boolean overlaps = booking.getPickupDate().before(existing.getDropoffDate()) && booking.getDropoffDate().after(existing.getPickupDate());
            if (overlaps) throw new IllegalStateException("Vehicle is already booked for the selected period");
        }
        if (booking.getId() == null || booking.getId().isEmpty()) booking.setId(UUID.randomUUID().toString());
        if (booking.getStatus() == null) booking.setStatus("PENDING");
        if (booking.getOwnerId() == null) {
            try {
                Map<?,?> vehicle=restTemplate.getForObject(vehicleUri + "/api/vehicles/code/"+booking.getVehicleId(),Map.class);
                if(vehicle!=null && vehicle.get("ownerId")!=null) booking.setOwnerId(vehicle.get("ownerId").toString());
            } catch(Exception ignored) {}
        }
        Booking saved = bookingRepository.save(booking);
        notify(saved.getUserId(), "customer", "BOOKING_CREATED", "Booking submitted", "Your vehicle booking is awaiting owner approval.");
        notify(saved.getOwnerId(), "owner", "BOOKING_REQUEST", "New booking request", "A customer requested one of your vehicles.");
        return saved;
    }

    public Booking getBookingById(String id) {
        return bookingRepository.findById(id).orElseThrow(() -> new RuntimeException("Booking not found"));
    }

    public List<Booking> getAllBookings(){return bookingRepository.findAll();}
    public List<Booking> getBookingsByUser(String userId) { return bookingRepository.findByUserId(userId); }
    public List<Booking> getBookingsByVehicle(String vehicleId) { return bookingRepository.findByVehicleId(vehicleId); }

    public Booking updateStatus(String id, String status) {
        Booking booking = getBookingById(id);
        String normalized=status==null?"":status.toUpperCase();
        if (!(normalized.equals("PENDING")||normalized.equals("CONFIRMED")||normalized.equals("ACTIVE")||normalized.equals("COMPLETED")||normalized.equals("CANCELLED")||normalized.equals("REJECTED"))) throw new IllegalArgumentException("Invalid booking status");
        booking.setStatus(normalized);
        Booking saved=bookingRepository.save(booking);
        notify(saved.getUserId(),"customer","BOOKING_STATUS","Booking status updated","Your booking status changed to "+normalized+".");
        notify(saved.getOwnerId(),"owner","BOOKING_STATUS","Booking status updated","Booking "+saved.getId()+" changed to "+normalized+".");
        return saved;
    }

    private void notify(String recipientId,String role,String type,String title,String message) {
        if (recipientId == null || recipientId.isBlank()) return;
        try {
            Map<String,Object> notification=new HashMap<>(); notification.put("recipientId",recipientId); notification.put("recipientRole",role); notification.put("type",type); notification.put("title",title); notification.put("message",message);
            restTemplate.postForEntity(notificationUri + "/api/v1/notifications",notification,Object.class);
        } catch (Exception ignored) { }
    }
}
