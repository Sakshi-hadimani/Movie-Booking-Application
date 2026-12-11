package com.example.MovieBookingApplication.service;

import java.util.HashSet;
import java.util.Set;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.MovieBookingApplication.dto.LoginRequestDTO;
import com.example.MovieBookingApplication.dto.LoginResponseDTO;
import com.example.MovieBookingApplication.dto.RegisterRequestDTO;
import com.example.MovieBookingApplication.entity.User;
import com.example.MovieBookingApplication.repository.UserRepository;

@Service
public class AuthenticationServiceImpl implements AuthenticationService {

	@Autowired
	private UserRepository userRepo;
	
	@Autowired
	private PasswordEncoder passwordEncoder;
	
	@Autowired
	private AuthenticationManager authenticationManager;
	
	@Autowired
	private JwtService jwtService;
	
	public User registerNormalUser(RegisterRequestDTO registerRequestDTO) {
		
		
		if(userRepo.findByUsername(registerRequestDTO.getUsername()).isPresent()) {
			throw new RuntimeException("user already registered");
		}
		
		Set<String> roles = new HashSet<String>();
		roles.add("ROLE_USER");
		
		User user = new User();
		user.setUsername(registerRequestDTO.getUsername());
		user.setEmail(registerRequestDTO.getEmail());
		user.setPassword(passwordEncoder.encode(registerRequestDTO.getPassword()));
		user.setRoles(roles);
		return userRepo.save(user);
	}
	
	public User registerAdminUser(RegisterRequestDTO registerRequestDTO) {
		
		
		if(userRepo.findByUsername(registerRequestDTO.getUsername()).isPresent()) {
			throw new RuntimeException("user already registered");
		}
		
		Set<String> roles = new HashSet<String>();
		roles.add("ROLE_ADMIN");
		roles.add("ROLE_USER");
		
		User user = new User();
		user.setUsername(registerRequestDTO.getUsername());
		user.setEmail(registerRequestDTO.getEmail());
		user.setPassword(passwordEncoder.encode(registerRequestDTO.getPassword()));
		user.setRoles(roles);
		return userRepo.save(user);
	}
	
    public LoginResponseDTO login(LoginRequestDTO loginRequestDTO) {
    	User user =userRepo.findByUsername(loginRequestDTO.getUsername())
    			.orElseThrow(() -> new RuntimeException("User not found"));
         
    	authenticationManager.authenticate(
    			  new UsernamePasswordAuthenticationToken(
    					  loginRequestDTO.getUsername(),
    					  loginRequestDTO.getPassword()
    			          )
    			);
    	String token = jwtService.generateTokens(user);
    	return LoginResponseDTO.builder()
    			       .jwtToken(token)
    			       .username(user.getUsername())
    			       .roles(user.getRoles())
    			       .build();
    }
    
}
