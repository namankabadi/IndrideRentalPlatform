package com.teks.naman.service;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCrypt;
import org.springframework.stereotype.Service;

import com.teks.naman.dto.CustomerDTO;
import com.teks.naman.exception.UserAlreadyExistsException;
import com.teks.naman.exception.UserNotFoundException;
import com.teks.naman.model.Customer;
import com.teks.naman.repository.CustomerRepository;

@Service
public class CustomerServiceImpl implements CustomerService {
	private CustomerRepository customerRepository;

	@Autowired
	public CustomerServiceImpl(CustomerRepository customerrepository) {
		this.customerRepository = customerrepository;
	}

	@Override
	public Customer register(Customer user) throws UserAlreadyExistsException {

		Optional<Customer> isUserExists = customerRepository.findByEmailId(user.getEmailId());

		if (isUserExists.isPresent())
			throw new UserAlreadyExistsException("User Already Exists.....");
		else {
			String encyrptedPassword = BCrypt.hashpw(user.getPassword(), BCrypt.gensalt());

			user.setPassword(encyrptedPassword);

			Customer newUser = customerRepository.save(user);
			return newUser;
		}

	}

	@Override
	public Customer login(CustomerDTO customerdto) throws UserNotFoundException {
		Customer userFound = null;
		Optional<Customer> isUserExists = customerRepository.findByEmailId(customerdto.getEmailId());

		if (isUserExists.isPresent()) {
			userFound = isUserExists.get();
			// check the password encrypted password stored in the database with the
			// password sent throug DTO

			boolean isValid = BCrypt.checkpw(customerdto.getPassword(), userFound.getPassword());

			if (isValid)
				return userFound;
			else
				throw new UserNotFoundException("User Not Found...");
		} else
			throw new UserNotFoundException("User Not Found...");
	}

	@Override
	public Customer findByEmail(String email) throws UserNotFoundException {
		return customerRepository.findByEmailId(email).orElseThrow(() -> new UserNotFoundException("User not found"));
	}

	@Override
	public Customer updateProfile(String email, Customer user) throws UserNotFoundException {
		Customer existingUser = findByEmail(email);
		existingUser.setFirstName(user.getFirstName());
		existingUser.setLastName(user.getLastName());
		existingUser.setPhNo(user.getPhNo());
		// Additional fields can be updated here
		return customerRepository.save(existingUser);
	}

    @Override
    public Customer getProfile(String email) throws UserNotFoundException {
        // Fetch customer by email from repository
        return customerRepository.findByEmailId(email)
                .orElseThrow(() -> new UserNotFoundException("User not found with email: " + email));
    }
}
