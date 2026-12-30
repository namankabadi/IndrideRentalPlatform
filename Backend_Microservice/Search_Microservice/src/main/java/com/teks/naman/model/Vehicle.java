package com.teks.naman.model;
//Vehicle.java

import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "vehicles")
public class Vehicle {
	@Id
	private String id;
	private String vehicleType;
	private String vehicleBrand;
	private String vehicleModel;
	private String regnNo;
	private String yearOfRegn;
	private String chassisNo;
	private String transmissionType;
	private String fuelType;
	private String location;
	private List<String> images; // Base64 encoded strings
	private String listunlistv;
	private String ownerId; // New field for owner ID
	private String vehicleCode; // New field for vehicle code
	private String pricePerHour; // New field for price per hour

	// Getters and setters

	public String getId() {
		return id;
	}

	public void setId(String id) {
		this.id = id;
	}

	public String getVehicleType() {
		return vehicleType;
	}

	public void setVehicleType(String vehicleType) {
		this.vehicleType = vehicleType;
	}

	public String getVehicleBrand() {
		return vehicleBrand;
	}

	public void setVehicleBrand(String vehicleBrand) {
		this.vehicleBrand = vehicleBrand;
	}

	public String getVehicleModel() {
		return vehicleModel;
	}

	public void setVehicleModel(String vehicleModel) {
		this.vehicleModel = vehicleModel;
	}

	public String getRegnNo() {
		return regnNo;
	}

	public void setRegnNo(String regnNo) {
		this.regnNo = regnNo;
	}

	public String getYearOfRegn() {
		return yearOfRegn;
	}

	public void setYearOfRegn(String yearOfRegn) {
		this.yearOfRegn = yearOfRegn;
	}

	public String getChassisNo() {
		return chassisNo;
	}

	public void setChassisNo(String chassisNo) {
		this.chassisNo = chassisNo;
	}

	public String getTransmissionType() {
		return transmissionType;
	}

	public void setTransmissionType(String transmissionType) {
		this.transmissionType = transmissionType;
	}

	public String getFuelType() {
		return fuelType;
	}

	public void setFuelType(String fuelType) {
		this.fuelType = fuelType;
	}

	public String getLocation() {
		return location;
	}

	public void setLocation(String location) {
		this.location = location;
	}

	public List<String> getImages() {
		return images;
	}

	public void setImages(List<String> images) {
		this.images = images;
	}

	public String getListunlistv() {
		return listunlistv;
	}

	public void setListunlistv(String listunlistv) {
		this.listunlistv = listunlistv;
	}

	public String getOwnerId() {
		return ownerId;
	}

	public void setOwnerId(String ownerId) {
		this.ownerId = ownerId;
	}

	public String getVehicleCode() {
		return vehicleCode;
	}

	public void setVehicleCode(String vehicleCode) {
		this.vehicleCode = vehicleCode;
	}

	public String getPricePerHour() {
		return pricePerHour;
	}

	public void setPricePerHour(String pricePerHour) {
		this.pricePerHour = pricePerHour;
	}

	public Vehicle() {
	}

	public Vehicle(String id, String vehicleType, String vehicleBrand, String vehicleModel, String regnNo,
			String yearOfRegn, String chassisNo, String transmissionType, String fuelType, String location,
			List<String> images, String listunlistv, String ownerId, String vehicleCode, String pricePerHour) {
		super();
		this.id = id;
		this.vehicleType = vehicleType;
		this.vehicleBrand = vehicleBrand;
		this.vehicleModel = vehicleModel;
		this.regnNo = regnNo;
		this.yearOfRegn = yearOfRegn;
		this.chassisNo = chassisNo;
		this.transmissionType = transmissionType;
		this.fuelType = fuelType;
		this.location = location;
		this.images = images;
		this.listunlistv = listunlistv;
		this.ownerId = ownerId;
		this.vehicleCode = vehicleCode;
		this.pricePerHour = pricePerHour;
	}

	@Override
	public String toString() {
		return "Vehicle [id=" + id + ", vehicleType=" + vehicleType + ", vehicleBrand=" + vehicleBrand
				+ ", vehicleModel=" + vehicleModel + ", regnNo=" + regnNo + ", yearOfRegn=" + yearOfRegn
				+ ", chassisNo=" + chassisNo + ", transmissionType=" + transmissionType + ", fuelType=" + fuelType
				+ ", location=" + location + ", images=" + images + ", listunlistv=" + listunlistv + ", ownerId="
				+ ownerId + ", vehicleCode=" + vehicleCode + ", pricePerHour=" + pricePerHour + "]";
	}

}
