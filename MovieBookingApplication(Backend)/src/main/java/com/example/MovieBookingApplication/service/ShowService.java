package com.example.MovieBookingApplication.service;

import java.util.List;

import com.example.MovieBookingApplication.dto.ShowDTO;
import com.example.MovieBookingApplication.entity.Show;

public interface ShowService {

	Show createShow(ShowDTO showDTO);
	
	List<Show> getAllShows();
	
	List<Show> getShowsByMovie(Long movieId);
	
	List<Show> getShowsByTheatre(Long theatreId);
	
    Show updateShow(Long id ,ShowDTO showDTO);
    
    void deleteShow(Long id);
}
