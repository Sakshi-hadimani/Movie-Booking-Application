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

import com.example.MovieBookingApplication.dto.ShowDTO;
import com.example.MovieBookingApplication.entity.Show;
import com.example.MovieBookingApplication.service.ShowService;

@RestController
@RequestMapping("/api/show")
public class ShowController {

	@Autowired
	private ShowService showService;
	
	@PostMapping("/createshow")
	@PreAuthorize("hasRole('ADMIN')")
	public ResponseEntity<Show> createShow(@RequestBody ShowDTO showDTO){
		return ResponseEntity.ok(showService.createShow(showDTO));
	}
	
	@GetMapping("/get-all-shows")
	public ResponseEntity<List<Show>> getAllShows(){
		return ResponseEntity.ok(showService.getAllShows());
	}
	
	@GetMapping("/get-shows-by-movie/{id}")
	public ResponseEntity<List<Show>> getShowsByMovie(@PathVariable Long id){
		return ResponseEntity.ok(showService.getShowsByMovie(id));
	}
	
	@GetMapping("/get-shows-by-theatre/{id}")
	public ResponseEntity<List<Show>> getShowsByTheatre(@PathVariable Long id){
		return ResponseEntity.ok(showService.getShowsByTheatre(id));
	}
	
	@PutMapping("/updateshow/{id}")
	@PreAuthorize("hasRole('ADMIN')")
	public ResponseEntity<Show> updateShow(@PathVariable Long id,@RequestBody ShowDTO showDTO){
		return ResponseEntity.ok(showService.updateShow(id,showDTO));
	}
	
	@DeleteMapping("/deleteshow/{id}")
	@PreAuthorize("hasRole('ADMIN')")
	public ResponseEntity<Void> deleteShow(@PathVariable Long id){
		showService.deleteShow(id);
		return ResponseEntity.ok().build();
	}
}
