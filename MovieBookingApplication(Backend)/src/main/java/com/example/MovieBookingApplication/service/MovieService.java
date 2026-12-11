package com.example.MovieBookingApplication.service;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;

import com.example.MovieBookingApplication.dto.MovieDTO;
import com.example.MovieBookingApplication.entity.Movie;

public interface MovieService {

	Movie addMovie(MovieDTO movieDTO );
	
    List<Movie> getAllMovies();
	
	List<Movie> getMoviesByGenre(String genre);
	
	List<Movie> getMoviesByLanguage(String language);
	
    Movie getMovieByTitle(String title);
	
	Movie updateMovie(Long id, MovieDTO movieDTO);
	
	void deleteMovie(Long id);
	
	
	
}
