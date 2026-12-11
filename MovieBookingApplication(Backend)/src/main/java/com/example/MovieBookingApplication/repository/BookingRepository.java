package com.example.MovieBookingApplication.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.MovieBookingApplication.entity.Booking;
import com.example.MovieBookingApplication.entity.BookingStatus;

public interface BookingRepository extends JpaRepository<Booking,Long> {

	List<Booking> findByUserId(Long userId);
	List<Booking> findByShowId(Long showId);
	List<Booking> findByBookingStatus(BookingStatus bookingStatus);
	
}
