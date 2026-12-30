package com.teks.naman.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.teks.naman.model.Customer;

@Repository
public interface CustomerRepository extends JpaRepository<Customer, String> {

//	Optional<Owner> findByEmail(String email);

	Optional<Customer> findByEmailId(String email);


}
