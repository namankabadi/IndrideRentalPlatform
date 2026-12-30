package com.teks.naman.service;

import com.teks.naman.dto.OwnerDTO;
import com.teks.naman.exception.UserAlreadyExistsException;
import com.teks.naman.exception.UserNotFoundException;
import com.teks.naman.model.Owner;

public interface OwnerService {

	public Owner register(Owner user) throws UserAlreadyExistsException;
	public Owner login(OwnerDTO user) throws UserNotFoundException;
	Owner getOwnerByEmail(String email) throws UserNotFoundException;
}
