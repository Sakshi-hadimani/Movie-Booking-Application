package com.example.MovieBookingApplication.service;

import java.util.List;

import org.springframework.web.bind.annotation.PathVariable;

import com.example.MovieBookingApplication.dto.BookingDTO;
import com.example.MovieBookingApplication.entity.Booking;
import com.example.MovieBookingApplication.entity.BookingStatus;

public interface BookingService {

	Booking createBooking(BookingDTO bookingDTO);
	
	List<Booking> getUserBookings(Long id);
	
	List<Booking> getShowBookings(Long id);
	
	Booking confirmBooking(Long id);
	
	Booking cancelBooking(Long id);
	
	List<Booking> getBookingsByStatus(BookingStatus bookingStatus);
}
