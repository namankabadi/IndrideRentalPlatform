package com.teks.naman.service;

import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.teks.naman.model.Vehicle;
import com.teks.naman.repository.VehicleRepository;



@Service
public class VehicleService {

    @Autowired
    VehicleRepository vehicleRepository;

    public java.util.List<Vehicle> findAll() {
        return vehicleRepository.findAll();
    }

    public Optional<Vehicle> findById(String id) {
        return vehicleRepository.findById(id);
    }

    public Optional<Vehicle> findByVehicleCode(String vehicleCode) {
        return vehicleRepository.findByVehicleCode(vehicleCode);
    }

    public Vehicle save(Vehicle vehicle) {
        if (vehicle.getVehicleCode() == null || vehicle.getVehicleCode().isBlank()) {
            vehicle.setVehicleCode("V" + java.util.UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        }
        if (vehicle.getImages() == null) vehicle.setImages(java.util.Collections.emptyList());
        if (vehicle.getListunlistv() == null || vehicle.getListunlistv().isBlank()) vehicle.setListunlistv("List");
        return vehicleRepository.save(vehicle);
    }

    public void deleteById(String id) {
        vehicleRepository.deleteById(id);
    }

}
