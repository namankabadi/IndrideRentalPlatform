package com.teks.naman.service;

//SearchService.java

import com.teks.naman.model.SearchCriteria;
import com.teks.naman.model.Vehicle;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class SearchService {

 @Autowired
 private OwnerServiceClient ownerServiceClient;

 public List<Vehicle> searchVehicles(SearchCriteria criteria) {
     List<Vehicle> allVehicles = ownerServiceClient.getAllVehicles();
     return allVehicles.stream()
             .filter(vehicle -> vehicle.getLocation().equals(criteria.getPickupLocation()) &&
                                vehicle.getVehicleType().equals(criteria.getVehicleType()) &&
                                vehicle.getListunlistv().equals("listed"))
             .collect(Collectors.toList());
 }
}
