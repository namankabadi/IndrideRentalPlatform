package com.teks.naman.service;

import com.teks.naman.dto.CustomerDTO;
import com.teks.naman.exception.UserAlreadyExistsException;
import com.teks.naman.exception.UserNotFoundException;
import com.teks.naman.model.Customer;

public interface CustomerService {
	public Customer register(Customer user) throws UserAlreadyExistsException;
	public Customer login(CustomerDTO user) throws UserNotFoundException;
	public Customer findByEmail(String email) throws UserNotFoundException;
	Customer updateProfile(String email, Customer user) throws UserNotFoundException;
	Customer getProfile(String email) throws UserNotFoundException;
}
