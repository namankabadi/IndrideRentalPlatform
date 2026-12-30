package com.teks.naman.service;


import com.teks.naman.model.Vehicle;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Arrays;
import java.util.List;

@Service
public class OwnerServiceClient {

 private static final String OWNER_SERVICE_URL = "http://localhost:8081/api/vehicles";



 @Autowired
 private RestTemplate restTemplate;

 public List<Vehicle> getAllVehicles() {
     Vehicle[] vehicles = restTemplate.getForObject(OWNER_SERVICE_URL, Vehicle[].class);
     return Arrays.asList(vehicles);
 }

}
