package com.example.MovieBookingApplication.service;

import com.example.MovieBookingApplication.dto.LoginRequestDTO;
import com.example.MovieBookingApplication.dto.LoginResponseDTO;
import com.example.MovieBookingApplication.dto.RegisterRequestDTO;
import com.example.MovieBookingApplication.entity.User;

public interface AuthenticationService {

	User registerNormalUser(RegisterRequestDTO registerRequestDTO);
	
	User registerAdminUser(RegisterRequestDTO registerRequestDTO);
	
	LoginResponseDTO login(LoginRequestDTO loginRequestDTO);
}
