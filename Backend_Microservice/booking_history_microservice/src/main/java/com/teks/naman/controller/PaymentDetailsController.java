package com.teks.naman.controller;

import com.teks.naman.model.PaymentDetails;
import com.teks.naman.service.PaymentDetailsServiceImpl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/payment-details")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class PaymentDetailsController {

    @Autowired
    PaymentDetailsServiceImpl paymentDetailsService;

    @PostMapping
    public PaymentDetails createPaymentDetails(@RequestBody PaymentDetails paymentDetails) {
        return paymentDetailsService.savePaymentDetails(paymentDetails);
    }

    @GetMapping("/booking-history/{customerId}") // Changed path variable name to customerId
    public List<PaymentDetails> getBookingHistoryByCustomerId(@PathVariable String customerId) {
        return paymentDetailsService.getBookingHistoryByCustomerId(customerId); // Updated method call accordingly
    }
    @GetMapping("/generate-payment-id")
    public String generatePaymentId() {
        return paymentDetailsService.generatePaymentId();
    }
}
