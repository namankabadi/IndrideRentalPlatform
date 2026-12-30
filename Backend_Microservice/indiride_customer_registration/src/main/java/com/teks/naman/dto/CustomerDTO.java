package com.teks.naman.dto;


public class CustomerDTO {

	private String emailId;
    private String password;
    CustomerDTO() {

    }
	public String getEmailId() {
		return emailId;
	}
	public void setEmailId(String email) {
		this.emailId = email;
	}
	public String getPassword() {
		return password;
	}
	public void setPassword(String password) {
		this.password = password;
	}
	public CustomerDTO(String email, String password) {
		super();
		this.emailId = email;
		this.password = password;
	}


}
