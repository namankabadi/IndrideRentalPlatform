package com.teks.naman.service;

import com.teks.naman.model.PaymentDetails;
import com.teks.naman.repository.PaymentDetailsRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class PaymentDetailsServiceImpl implements PaymentDetailService {

    private final PaymentDetailsRepository paymentDetailsRepository;

    @Autowired
    public PaymentDetailsServiceImpl(PaymentDetailsRepository paymentDetailsRepository) {
        this.paymentDetailsRepository = paymentDetailsRepository;
    }

    @Override
    public PaymentDetails savePaymentDetails(PaymentDetails paymentDetails) {
        return paymentDetailsRepository.save(paymentDetails);
    }

    @Override
    public List<PaymentDetails> getBookingHistoryByCustomerId(String customerId) {
        return paymentDetailsRepository.findByCustomerIdOrderByPickupDateDesc(customerId);
    }
    @Override
    public String generatePaymentId() {
        return UUID.randomUUID().toString();
    }
}
