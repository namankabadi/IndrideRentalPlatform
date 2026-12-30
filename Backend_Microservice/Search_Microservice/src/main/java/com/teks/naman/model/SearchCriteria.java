package com.teks.naman.model;
//SearchCriteria.java


public class SearchCriteria {
    private String pickupLocation;
    private String pickupDate;
    private String pickupTime;
    private String dropoffDate;
    private String dropoffTime;
    private String vehicleType;
	public String getPickupLocation() {
		return pickupLocation;
	}
	public void setPickupLocation(String pickupLocation) {
		this.pickupLocation = pickupLocation;
	}
	public String getPickupDate() {
		return pickupDate;
	}
	public void setPickupDate(String pickupDate) {
		this.pickupDate = pickupDate;
	}
	public String getPickupTime() {
		return pickupTime;
	}
	public void setPickupTime(String pickupTime) {
		this.pickupTime = pickupTime;
	}
	public String getDropoffDate() {
		return dropoffDate;
	}
	public void setDropoffDate(String dropoffDate) {
		this.dropoffDate = dropoffDate;
	}
	public String getDropoffTime() {
		return dropoffTime;
	}
	public void setDropoffTime(String dropoffTime) {
		this.dropoffTime = dropoffTime;
	}
	public String getVehicleType() {
		return vehicleType;
	}
	public void setVehicleType(String vehicleType) {
		this.vehicleType = vehicleType;
	}
	public SearchCriteria(String pickupLocation, String pickupDate, String pickupTime, String dropoffDate,
			String dropoffTime, String vehicleType) {
		super();
		this.pickupLocation = pickupLocation;
		this.pickupDate = pickupDate;
		this.pickupTime = pickupTime;
		this.dropoffDate = dropoffDate;
		this.dropoffTime = dropoffTime;
		this.vehicleType = vehicleType;
	}
	@Override
	public String toString() {
		return "SearchCriteria [pickupLocation=" + pickupLocation + ", pickupDate=" + pickupDate + ", pickupTime="
				+ pickupTime + ", dropoffDate=" + dropoffDate + ", dropoffTime=" + dropoffTime + ", vehicleType="
				+ vehicleType + "]";
	}
	public SearchCriteria() {

	}


}
