package com.teks.naman.controller;

import com.teks.naman.model.Booking;
import com.teks.naman.service.BookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/bookings")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class BookingController {

    @Autowired
    private BookingService bookingService;

    @GetMapping
    public List<Booking> getAllBookings() {
        return bookingService.getAllBookings();
    }

    @PostMapping
    public Booking createBooking(@RequestBody Booking booking) {
        return bookingService.createBooking(booking);
    }

    @GetMapping("/booking-info/{bookingId}")
    public Booking getBookingInfo(@PathVariable String bookingId) {
        return bookingService.getBookingById(bookingId);
    }

    @GetMapping("/{id}")
    public Booking getBooking(@PathVariable String id) {
        return bookingService.getBookingById(id);
    }

    @GetMapping("/customer/{userId}")
    public List<Booking> getCustomerBookings(@PathVariable String userId) {
        return bookingService.getBookingsByUser(userId);
    }

    @GetMapping("/vehicle/{vehicleId}")
    public List<Booking> getVehicleBookings(@PathVariable String vehicleId) {
        return bookingService.getBookingsByVehicle(vehicleId);
    }

    @PatchMapping("/{id}/status")
    public Booking updateStatus(@PathVariable String id, @RequestParam String status) {
        return bookingService.updateStatus(id,status);
    }
}
