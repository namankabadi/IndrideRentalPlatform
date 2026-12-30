package com.teks.naman.service;


import com.teks.naman.model.PaymentDetails;

import java.util.List;

public interface PaymentDetailService {

    PaymentDetails savePaymentDetails(PaymentDetails paymentDetails);

    List<PaymentDetails> getBookingHistoryByCustomerId(String customerId);
    String generatePaymentId();
}
