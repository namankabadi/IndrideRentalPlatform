package com.teks.naman.controller;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

import com.teks.naman.model.SearchCriteria;
import com.teks.naman.model.Vehicle;
import com.teks.naman.service.VehicleService;

@RestController
@RequestMapping("/api/v1")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class SearchController {


    @Autowired
    RestTemplate restTemplate;

    @Autowired
    VehicleService vehicleService;

    private static final Logger logger = LoggerFactory.getLogger(SearchController.class);

    @Value("${VEHICLE_URI:http://localhost:8600}")
    private String vehicleUri;

    @PostMapping("/search")
    public List<Vehicle> searchVehicles(@RequestBody SearchCriteria criteria) {
        logger.info("Search criteria received: {}", criteria);
        String url = vehicleUri + "/api/vehicles";
        Vehicle[] vehicles;
        try {
            vehicles = restTemplate.getForObject(url, Vehicle[].class);
        } catch (RestClientException ex) {
            logger.warn("Vehicle service unavailable at {}", url, ex);
            return Collections.emptyList();
        }
        if (vehicles == null) {
            logger.warn("Vehicle service returned no response at {}", url);
            return Collections.emptyList();
        }

        logger.info("Fetched {} vehicles", vehicles.length);

        // Filter vehicles based on search criteria
        List<Vehicle> filteredVehicles = Arrays.stream(vehicles)
                .filter(vehicle -> vehicle.getLocation() != null && vehicle.getLocation().equalsIgnoreCase(criteria.getPickupLocation()))
                .filter(vehicle -> criteria.getVehicleType() == null || criteria.getVehicleType().isBlank() || (vehicle.getVehicleType() != null && vehicle.getVehicleType().equalsIgnoreCase(criteria.getVehicleType())))
                .filter(vehicle -> "list".equalsIgnoreCase(vehicle.getListunlistv()))
                .collect(Collectors.toList());

        return filteredVehicles;
    }

    @GetMapping("/filter")
    public List<Vehicle> filterVehicles(@RequestParam String sortBy) {
        String url = vehicleUri + "/api/vehicles";
        Vehicle[] vehicles;
        try {
            vehicles = restTemplate.getForObject(url, Vehicle[].class);
        } catch (RestClientException ex) {
            logger.warn("Vehicle service unavailable at {}", url, ex);
            return Collections.emptyList();
        }
        if (vehicles == null) {
            logger.warn("Vehicle service returned no response at {}", url);
            return Collections.emptyList();
        }

        // Filter and sort vehicles based on provided criteria
        List<Vehicle> filteredVehicles = Arrays.stream(vehicles)
                .filter(vehicle -> "list".equalsIgnoreCase(vehicle.getListunlistv())) // Null-safe comparison
                .sorted((v1, v2) -> {
                    double price1 = parsePrice(v1.getPricePerHour());
                    double price2 = parsePrice(v2.getPricePerHour());

                    if (sortBy.equalsIgnoreCase("lowToHigh")) {
                        return Double.compare(price1, price2);
                    } else {
                        return Double.compare(price2, price1);
                    }
                })
                .collect(Collectors.toList());

        return filteredVehicles;
    }

    // Helper method to parse price string to double, handling NumberFormatException
    private double parsePrice(String priceStr) {
        try {
            return Double.parseDouble(priceStr);
        } catch (NumberFormatException e) {
            // Handle parsing error, e.g., log and return a default value
            // For simplicity, we'll return 0.0 as the default value
            return 0.0;
        }
    }



    @GetMapping("/vehicles/{id}")
    public Vehicle getVehicleById(@PathVariable String id) {
        return vehicleService.findById(id).orElseThrow();
    }
}
