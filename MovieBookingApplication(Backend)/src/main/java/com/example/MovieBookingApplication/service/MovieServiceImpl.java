package com.example.MovieBookingApplication.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.example.MovieBookingApplication.dto.MovieDTO;
import com.example.MovieBookingApplication.entity.Movie;
import com.example.MovieBookingApplication.repository.MovieRepository;

@Service
public class MovieServiceImpl implements MovieService{

	@Autowired
	private MovieRepository movieRepo;

	@Override
	public Movie addMovie(MovieDTO movieDTO) {
		Movie movie = new Movie();
		movie.setName(movieDTO.getName());
		movie.setDescription(movieDTO.getDescription());
		movie.setGenre(movieDTO.getGenre());
		movie.setDuration(movieDTO.getDuration());
		movie.setLanguage(movieDTO.getLanguage());
		movie.setReleaseDate(movieDTO.getReleaseDate());
		
		return movieRepo.save(movie);
	
	}

	@Override
	public List<Movie> getAllMovies() {
		return movieRepo.findAll();
		
	}

	@Override
	public List<Movie> getMoviesByGenre(String genre) {
		return movieRepo.findByGenre(genre).orElseThrow(() -> new RuntimeException("movie by genre "+genre+ " not found"));
	
	}

	@Override
	public List<Movie> getMoviesByLanguage(String language) {
		
		return movieRepo.findByLanguage(language).orElseThrow(() -> new RuntimeException("No movies found of language "+language));
	}

	@Override
	public  Movie getMovieByTitle(String title) {
		
		return movieRepo.findByName(title).orElseThrow(() -> new RuntimeException("No movie found for title "+title));
	}

	@Override
	public Movie updateMovie(Long id, MovieDTO movieDTO) {
		Optional<Movie> getMovieById = movieRepo.findById(id);
		if(getMovieById.isPresent()) {
			Movie updatedMovie = getMovieById.get();
			updatedMovie.setName(movieDTO.getName());
			updatedMovie.setDescription(movieDTO.getDescription());
			updatedMovie.setGenre(movieDTO.getGenre());
			updatedMovie.setDuration(movieDTO.getDuration());
			updatedMovie.setLanguage(movieDTO.getLanguage());
			updatedMovie.setReleaseDate(movieDTO.getReleaseDate());
		 
			return movieRepo.save(updatedMovie);
		}
		else {
			throw new RuntimeException("No movie found for id "+id);
		}
	}

	@Override
	public void deleteMovie(Long id) {
		
		Optional<Movie> existsById = movieRepo.findById(id);
		if(existsById.isPresent()) {
			movieRepo.deleteById(id);
		}
		else {
			throw new RuntimeException("No movie found for id "+id);
		}
	}
	
	
}
