package com.example.MovieBookingApplication.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.MovieBookingApplication.dto.ShowDTO;
import com.example.MovieBookingApplication.entity.Booking;
import com.example.MovieBookingApplication.entity.Movie;
import com.example.MovieBookingApplication.entity.Show;
import com.example.MovieBookingApplication.entity.Theatre;
import com.example.MovieBookingApplication.repository.MovieRepository;
import com.example.MovieBookingApplication.repository.ShowRepository;
import com.example.MovieBookingApplication.repository.TheatreRepository;

@Service
public class ShowServiceImpl implements ShowService{

	@Autowired
	private ShowRepository showRepo;
	
	@Autowired
	private MovieRepository movieRepo;
	
	@Autowired
	private TheatreRepository theatreRepo;
	@Override
	public Show createShow(ShowDTO showDTO) {
		Movie movie = movieRepo.findById(showDTO.getMovieId()).orElseThrow(() -> new RuntimeException("No movie found for id "+showDTO.getMovieId()));
		Theatre theatre = theatreRepo.findById(showDTO.getTheatreId()).orElseThrow(() -> new RuntimeException("No theatre found for id "+ showDTO.getTheatreId()));
		Show show = new Show();
		show.setPrice(showDTO.getPrice());
		show.setShowTime(showDTO.getShowTime());
		show.setMovie(movie);
		show.setTheatre(theatre);
		return showRepo.save(show);
	}

	@Override
	public List<Show> getAllShows() {
		
		return showRepo.findAll();
	}

	@Override
	public List<Show> getShowsByMovie(Long movieId) {
		
		return showRepo.findByMovieId(movieId).orElseThrow(() -> new RuntimeException("No shows found for movie with id  "+movieId));
	}
	
	
	@Override
	public List<Show> getShowsByTheatre(Long theatreId) {
		return showRepo.findByTheatreId(theatreId).orElseThrow(() -> new RuntimeException("No shows found for  theatre with id "+theatreId));
	
	}

	@Override
	public Show updateShow(Long id, ShowDTO showDTO) {
		
		Optional<Show> getShowById = showRepo.findById(id);
		if(getShowById.isPresent()) {
			Movie movie = movieRepo.findById(showDTO.getMovieId()).orElseThrow(() -> new RuntimeException("No movie found for id "+showDTO.getMovieId()));
			Theatre theatre = theatreRepo.findById(showDTO.getTheatreId()).orElseThrow(() -> new RuntimeException("No theatre found for id "+ showDTO.getTheatreId()));
			Show existingShow = getShowById.get();
			existingShow.setPrice(showDTO.getPrice());
			existingShow.setShowTime(showDTO.getShowTime());
			existingShow.setMovie(movie);
			existingShow.setTheatre(theatre);
			return showRepo.save(existingShow);
		}
		else {
			throw new RuntimeException("Show not found with id "+id);
		}
	}

	@Override
	public void deleteShow(Long id) {
		
		if(!showRepo.existsById(id)) {
			throw new RuntimeException("No show available with id "+id);
		}
		
		List<Booking> bookings = showRepo.findById(id).get().getBookings();
		if(!bookings.isEmpty()) {
			throw new RuntimeException("Can't delete show with existing bookings");
		}
		
		showRepo.deleteById(id);
		
	}

}
