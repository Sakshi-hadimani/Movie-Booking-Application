package com.example.MovieBookingApplication.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.MovieBookingApplication.dto.TheatreDTO;
import com.example.MovieBookingApplication.entity.Movie;
import com.example.MovieBookingApplication.entity.Theatre;
import com.example.MovieBookingApplication.repository.TheatreRepository;

@Service
public class TheatreServiceImpl implements TheatreService {

	@Autowired
	private TheatreRepository theatreRepo;

	@Override
	public Theatre addTheatre(TheatreDTO theatreDTO) {
		Theatre theatre = new Theatre();
		theatre.setTheatreName(theatreDTO.getTheatreName());
		theatre.setTheatreLocation(theatreDTO.getTheatreLocation());
		theatre.setTheatreCapacity(theatreDTO.getTheatreCapacity());
		theatre.setTheatreScreenType(theatreDTO.getTheatreScreenType());
		return theatreRepo.save(theatre);
	}

	@Override
	public List<Theatre> getTheatreByLocation(String Location) {
		
		return theatreRepo.findByTheatreLocation(Location).orElseThrow(() -> new RuntimeException("No theatres found at location "+Location));
	}

	@Override
	public Theatre updateTheatre(Long id, TheatreDTO theatreDTO) {
		Optional<Theatre> existingTheatre = theatreRepo.findById(id);
		if(existingTheatre.isPresent()) {
			Theatre updatedTheatre = existingTheatre.get();
			updatedTheatre.setTheatreName(theatreDTO.getTheatreName());
			updatedTheatre.setTheatreLocation(theatreDTO.getTheatreLocation());
			updatedTheatre.setTheatreCapacity(theatreDTO.getTheatreCapacity());
			updatedTheatre.setTheatreScreenType(theatreDTO.getTheatreScreenType());
			return theatreRepo.save(updatedTheatre);
		}
		else {
			throw new RuntimeException("No theatre found with id "+id);
		}
		
		
	}

	@Override
	public void deleteTheatre(Long id) {
		
		Optional<Theatre> existsById = theatreRepo.findById(id);
		if(existsById.isPresent()) {
			theatreRepo.deleteById(id);
		}
		else {
			throw new RuntimeException("No theatre found with id "+id);
		}
	}
	}
	
	

