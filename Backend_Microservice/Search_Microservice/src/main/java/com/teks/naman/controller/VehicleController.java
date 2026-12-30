package com.teks.naman.controller;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.List;

import com.teks.naman.model.Vehicle;
import com.teks.naman.service.VehicleService;


@RestController
@RequestMapping("/api")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class VehicleController {
	@Autowired
	VehicleService vehicleService;

	@GetMapping("/vehicles")
	public List<Vehicle> getAllVehicles() {
		return vehicleService.findAll();
	}

	@GetMapping("/vehicles/code/{vehicleCode}")
	public ResponseEntity<Vehicle> getVehicleByCode(@PathVariable String vehicleCode) {
		return vehicleService.findByVehicleCode(vehicleCode)
				.map(ResponseEntity::ok)
				.orElseGet(() -> ResponseEntity.notFound().build());
	}

	@GetMapping("/vehicles/{id}")
	public ResponseEntity<Vehicle> getVehicleById(@PathVariable String id) {
		return vehicleService.findById(id)
				.map(ResponseEntity::ok)
				.orElseGet(() -> ResponseEntity.notFound().build());
	}

	@PostMapping("/vehicles")
	public Vehicle createVehicle(@RequestBody Vehicle vehicle) {
		return vehicleService.save(vehicle);
	}

	@PutMapping("/vehicles/{id}")
	public ResponseEntity<Vehicle> updateVehicle(@PathVariable String id, @RequestBody Vehicle vehicle) {
		if (vehicleService.findById(id).isEmpty()) {
			return ResponseEntity.notFound().build();
		}
		vehicle.setId(id);
		return ResponseEntity.ok(vehicleService.save(vehicle));
	}

	@DeleteMapping("/vehicles/{id}")
	public ResponseEntity<Void> deleteVehicle(@PathVariable String id) {
		if (vehicleService.findById(id).isEmpty()) {
			return ResponseEntity.notFound().build();
		}
		vehicleService.deleteById(id);
		return ResponseEntity.noContent().build();
	}
}
