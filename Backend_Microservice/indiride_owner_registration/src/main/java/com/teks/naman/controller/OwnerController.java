package com.teks.naman.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.teks.naman.dto.OwnerDTO;
import com.teks.naman.exception.UserAlreadyExistsException;
import com.teks.naman.exception.UserNotFoundException;
import com.teks.naman.model.Owner;
import com.teks.naman.service.OwnerService;
import com.teks.naman.util.JwtUtils;

@RestController
@RequestMapping("/api/v2")
@CrossOrigin(origins = { "http://localhost:3000", "http://localhost:3001", "http://localhost:3002" })
public class OwnerController {

	private OwnerService ownerService;

	@Autowired
	public OwnerController(OwnerService ownerService) {
		super();
		this.ownerService = ownerService;
	}

	@PostMapping("/users/ownerregister")
	public ResponseEntity<?> register(@RequestBody Owner user) {

		try {
			Owner newUser = ownerService.register(user);

			return new ResponseEntity<Owner>(newUser, HttpStatus.CREATED); // 201
		}

		catch (UserAlreadyExistsException exe) {
			return new ResponseEntity<String>(exe.getMessage(), HttpStatus.CONFLICT); // 409
		}

	}

	@PostMapping("/users/ownerlogin")
	public ResponseEntity<?> login(@RequestBody OwnerDTO userDTO) {

		try {
			Owner newUser = ownerService.login(userDTO);

			Map<String, String> tokenGenerated = JwtUtils.generateToken(userDTO.getEmailId());

			return new ResponseEntity<Map<String, String>>(tokenGenerated, HttpStatus.OK);// 200
		}

		catch (UserNotFoundException exe) {
			return new ResponseEntity<String>(exe.getMessage(), HttpStatus.NOT_FOUND); // 404
		}
	}
	@GetMapping("/users/ownerProfile")
    public ResponseEntity<?> getProfile(@RequestHeader("Authorization") String token) {
        try {
            String email = JwtUtils.extractUsername(token.substring(7)); // Extract email from JWT
            Owner owner = ownerService.getOwnerByEmail(email); // Fetch owner details from service
            return ResponseEntity.ok(owner); // Return owner details as JSON response
        } catch (UserNotFoundException ex) {
            return ResponseEntity.notFound().build(); // Handle user not found
        } catch (Exception ex) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(ex.getMessage()); // Handle other exceptions
        }
    }

}
