package com.example.MovieBookingApplication.service;

import java.util.List;

import com.example.MovieBookingApplication.dto.TheatreDTO;
import com.example.MovieBookingApplication.entity.Theatre;

public interface TheatreService {

	Theatre addTheatre(TheatreDTO theatreDTO);
	
	List<Theatre> getTheatreByLocation(String Location);
	
	Theatre updateTheatre(Long id,TheatreDTO theatreDTO);
	
	void deleteTheatre(Long id);
}
