package com.example.MovieBookingApplication.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.MovieBookingApplication.entity.Theatre;

public interface TheatreRepository extends JpaRepository<Theatre,Long> {

	Optional<List<Theatre>> findByTheatreLocation(String Location);
}
