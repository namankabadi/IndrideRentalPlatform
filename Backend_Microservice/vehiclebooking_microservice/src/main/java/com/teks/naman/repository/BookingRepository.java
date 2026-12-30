package com.teks.naman.repository;

import com.teks.naman.model.Booking;

import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;

import org.springframework.stereotype.Repository;

@Repository
public interface BookingRepository extends MongoRepository<Booking, String> {

	List<Booking> findByVehicleId(String vehicleId);
	List<Booking> findByUserId(String userId);

}
