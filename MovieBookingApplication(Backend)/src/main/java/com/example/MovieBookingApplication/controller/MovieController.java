package com.example.MovieBookingApplication.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.MovieBookingApplication.dto.MovieDTO;
import com.example.MovieBookingApplication.entity.Movie;
import com.example.MovieBookingApplication.service.MovieServiceImpl;

@RestController
@RequestMapping("/api/movies")
public class MovieController {

	@Autowired
	private MovieServiceImpl movieService;
	
	@PostMapping("/addMovie")
	@PreAuthorize("hasRole('ADMIN')")
	public ResponseEntity<Movie> addMovie(@RequestBody MovieDTO movieDTO ){
		return ResponseEntity.ok(movieService.addMovie(movieDTO));
	}
	
	@GetMapping("/get-all-movies")
	public ResponseEntity<List<Movie>> getAllMovies(){
		return ResponseEntity.ok(movieService.getAllMovies());
	}
	
	@GetMapping("/get-movies-by-genre")
	public ResponseEntity<List<Movie>> getMoviesByGenre(@RequestParam String genre){
		return ResponseEntity.ok(movieService.getMoviesByGenre(genre));
	}
	
	@GetMapping("/get-movies-by-language")
	public ResponseEntity<List<Movie>> getMoviesByLanguage(@RequestParam String language){
		return ResponseEntity.ok(movieService.getMoviesByLanguage(language));
	}
	
	@GetMapping("/get-movie-by-title")
	public ResponseEntity<Movie> getMovieByTitle(@RequestParam String title){
		return ResponseEntity.ok(movieService.getMovieByTitle(title));
	}
	
	@PutMapping("/updatemovie/{id}")
	@PreAuthorize("hasRole('ADMIN')")
	public ResponseEntity<Movie> updateMovie(@PathVariable Long id, @RequestBody MovieDTO movieDTO){
		return ResponseEntity.ok(movieService.updateMovie(id,movieDTO));
	}
	
	@DeleteMapping("/deletemovie/{id}")
	@PreAuthorize("hasRole('ADMIN')")
	public ResponseEntity<Void> deleteMovie(@PathVariable Long id) {
		movieService.deleteMovie(id);
		return ResponseEntity.ok().build();
	
	}
	
}
