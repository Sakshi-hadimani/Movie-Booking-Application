package com.example.MovieBookingApplication.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.MovieBookingApplication.dto.BookingDTO;
import com.example.MovieBookingApplication.entity.Booking;
import com.example.MovieBookingApplication.entity.BookingStatus;
import com.example.MovieBookingApplication.entity.Show;
import com.example.MovieBookingApplication.entity.User;
import com.example.MovieBookingApplication.repository.BookingRepository;
import com.example.MovieBookingApplication.repository.ShowRepository;
import com.example.MovieBookingApplication.repository.UserRepository;

@Service
public class BookingServiceImpl implements BookingService{
	
	@Autowired
	private BookingRepository bookingRepo;

	@Autowired
	private UserRepository userRepo;
	@Autowired
	private ShowRepository showRepo;
	
	@Override
	public Booking createBooking(BookingDTO bookingDTO) {
		Show show = showRepo.findById(bookingDTO.getShowId()).orElseThrow(()-> new RuntimeException("show not found"));
		
		if(!isSeatsAvailable(show.getId(),bookingDTO.getNumberOfSeats())){
			throw new RuntimeException("Not enough seats available");
		}
		
		if(bookingDTO.getSeatNumbers().size()!=bookingDTO.getNumberOfSeats()) {
			throw new RuntimeException("seat numbers and number of seats must be equal");
		}
		
		validateDuplicateSeats(show.getId(),bookingDTO.getSeatNumbers());
		
		User user = userRepo.findById(bookingDTO.getUserId())
				.orElseThrow(() -> new RuntimeException("User not found"));
		
		Booking booking = new Booking();
		booking.setUser(user);
		booking.setShow(show);
		booking.setNumberOfSeats(bookingDTO.getNumberOfSeats());
		booking.setSeatNumbers(bookingDTO.getSeatNumbers());
		booking.setPrice(calculateTotalAmount(show.getPrice(),bookingDTO.getNumberOfSeats()));
		booking.setBookingTime(LocalDateTime.now());
		booking.setBookingStatus(BookingStatus.PENDING);
		return bookingRepo.save(booking);
	}
	
	public Double calculateTotalAmount(Double price,Integer numberOfSeats) {
		return price*numberOfSeats;
	}
	public boolean isSeatsAvailable(Long showId,Integer numberOfSeats) {
		Show show = showRepo.findById(showId).orElseThrow(()-> new RuntimeException("show not found"));
		int bookedSeats = show.getBookings().stream().
				               filter(booking -> booking.getBookingStatus()!=BookingStatus.CANCELLED)
				               .mapToInt(Booking::getNumberOfSeats)
				               .sum();
		return (show.getTheatre().getTheatreCapacity() - bookedSeats) >=numberOfSeats;
	}
	
	public void validateDuplicateSeats(Long showId,List<String> seatNumbers) {
		Show show = showRepo.findById(showId).orElseThrow(()-> new RuntimeException("show not found"));
		Set<String> occupiedSeats = show.getBookings().stream().
				                       filter(b->b.getBookingStatus()!=BookingStatus.CANCELLED)
				                       .flatMap(b->b.getSeatNumbers().stream())
				                        .collect(Collectors.toSet());
		List<String> duplicateSeats = seatNumbers.stream().filter(occupiedSeats::contains)
				                               .collect(Collectors.toList());
		
		if(!duplicateSeats.isEmpty()) {
			throw new RuntimeException("Seats are already booked");
		}
	}

	@Override
	public List<Booking> getUserBookings(Long userId) {
		
		return bookingRepo.findByUserId(userId);
	}

	@Override
	public List<Booking> getShowBookings(Long showId) {
		return bookingRepo.findByShowId(showId);
	}

	@Override
	public Booking confirmBooking(Long bookingId) {
		Booking booking = bookingRepo.findById(bookingId).orElseThrow(() -> new RuntimeException("Booking not found"));
		if(booking.getBookingStatus()!=BookingStatus.PENDING) {
			throw new RuntimeException("Booking is not in pending state");
		}
		
		// payment process
		booking.setBookingStatus(BookingStatus.CONFIRMED);
		return bookingRepo.save(booking);
	}

	@Override
	public Booking cancelBooking(Long bookingId) {
		Booking booking = bookingRepo.findById(bookingId).orElseThrow(() -> new RuntimeException("Booking not found"));
		validateCancellation(booking);
		
		booking.setBookingStatus(BookingStatus.CANCELLED);
		return bookingRepo.save(booking);
	}
	
	public void validateCancellation(Booking booking) {
		LocalDateTime showTime=booking.getShow().getShowTime();
		LocalDateTime deadLineTime = showTime.minusHours(2);
		
		if(LocalDateTime.now().isAfter(deadLineTime)){
			throw new RuntimeException("Cannot cancel booking");
		}
		
		if(booking.getBookingStatus() == BookingStatus.CANCELLED) {
			throw new RuntimeException("Booking Already been cancelled");
		}
	}

	@Override
	public List<Booking> getBookingsByStatus(BookingStatus bookingStatus) {
		
		return bookingRepo.findByBookingStatus(bookingStatus);
	}
	
	
}
