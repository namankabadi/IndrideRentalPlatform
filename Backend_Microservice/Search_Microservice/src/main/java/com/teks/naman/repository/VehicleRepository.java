package com.teks.naman.repository;


import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.teks.naman.model.Vehicle;


@Repository
public interface VehicleRepository extends MongoRepository<Vehicle,String> {

	Optional<Vehicle> findById(String id);
	Optional<Vehicle> findByVehicleCode(String vehicleCode);
    // JpaRepository already provides basic CRUD methods, including findById
}
