package com.teks.naman.controller;

import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import io.jsonwebtoken.JwtException;

import com.teks.naman.dto.CustomerDTO;
import com.teks.naman.exception.UserAlreadyExistsException;
import com.teks.naman.exception.UserNotFoundException;
import com.teks.naman.model.Customer;
import com.teks.naman.service.CustomerService;
import com.teks.naman.utils.JwtUtils;

@RestController
@RequestMapping("/api/v1")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001", "http://localhost:3002"})
public class CustomerController {

    private static final Logger logger = LoggerFactory.getLogger(CustomerController.class);

    private final CustomerService customerservice;

    @Autowired
    public CustomerController(CustomerService customerservice) {
        this.customerservice = customerservice;
    }

    @PostMapping("/users/customerRegister")
    public ResponseEntity<?> register(@RequestBody Customer user) {
        logger.info("Registering new customer with email: {}", user.getEmailId());
        try {
            Customer newUser = customerservice.register(user);
            logger.info("Successfully registered customer with email: {}", newUser.getEmailId());
            return new ResponseEntity<Customer>(newUser, HttpStatus.CREATED); // HTTP 201 Created
        } catch (UserAlreadyExistsException exe) {
            logger.error("User already exists with email: {}", user.getEmailId(), exe);
            return new ResponseEntity<String>(exe.getMessage(), HttpStatus.CONFLICT); // HTTP 409 Conflict
        }
    }

    @PostMapping("/users/customerlogin")
    public ResponseEntity<?> login(@RequestBody CustomerDTO userDTO) {
        logger.info("Customer login attempt with email: {}", userDTO.getEmailId());
        try {
            Customer newUser = customerservice.login(userDTO);
            Map<String, String> tokenGenerated = JwtUtils.generateToken(userDTO.getEmailId());
            logger.info("Customer logged in successfully with email: {}", userDTO.getEmailId());
            return new ResponseEntity<Map<String, String>>(tokenGenerated, HttpStatus.OK); // HTTP 200 OK
        } catch (UserNotFoundException exe) {
            logger.error("User not found with email: {}", userDTO.getEmailId(), exe);
            return new ResponseEntity<String>(exe.getMessage(), HttpStatus.NOT_FOUND); // HTTP 404 Not Found
        }
    }

    @PatchMapping("/users/customerProfile")
    @PutMapping("/users/customerProfile")
    public ResponseEntity<?> updateProfile(@RequestHeader(value = "Authorization", required = false) String token, @RequestBody Customer user) {
        try {
            String email = extractEmail(token);
            Customer updatedUser = customerservice.updateProfile(email, user);
            logger.info("Profile updated successfully for customer with email: {}", email);
            return new ResponseEntity<Customer>(updatedUser, HttpStatus.OK); // HTTP 200 OK
        } catch (UserNotFoundException exe) {
            logger.error("User not found while updating profile", exe);
            return new ResponseEntity<String>(exe.getMessage(), HttpStatus.NOT_FOUND);
        } catch (IllegalArgumentException | JwtException exe) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Missing or invalid Authorization header");
        }
    }

    @GetMapping("/users/customerProfile")
    public ResponseEntity<?> getProfile(@RequestHeader(value = "Authorization", required = false) String token) {
        try {
            String email = extractEmail(token);
            Customer customer = customerservice.findByEmail(email); // Fetch customer details from service
            logger.info("Profile fetched successfully for customer with email: {}", email);
            return ResponseEntity.ok(customer); // Return customer details as JSON response
        } catch (IllegalArgumentException | JwtException ex) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Missing or invalid Authorization header");
        } catch (UserNotFoundException ex) {
            logger.error("User not found while fetching profile", ex);
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ex.getMessage()); // Handle user not found
        } catch (Exception ex) {
            logger.error("Error fetching profile for customer", ex);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(ex.getMessage()); // Handle other exceptions
        }
    }

    private String extractEmail(String authorizationHeader) {
        if (authorizationHeader == null || !authorizationHeader.startsWith("Bearer ")) {
            throw new IllegalArgumentException("Missing Bearer token");
        }
        String token = authorizationHeader.substring(7).trim();
        if (token.isEmpty()) {
            throw new IllegalArgumentException("Missing Bearer token");
        }
        return JwtUtils.extractUsername(token);
    }
}
