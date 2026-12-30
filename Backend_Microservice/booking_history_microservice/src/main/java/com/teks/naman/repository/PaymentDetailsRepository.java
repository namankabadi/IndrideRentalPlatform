package com.teks.naman.repository;

import com.teks.naman.model.PaymentDetails;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

public interface PaymentDetailsRepository extends MongoRepository<PaymentDetails, String> {

	 List<PaymentDetails> findByPaymentId(String paymentId);
	 List<PaymentDetails> findByCustomerId(String customerId);
	 List<PaymentDetails> findByCustomerIdOrderByPickupDateDesc(String customerId);
}
