package com.example.MovieBookingApplication.dto;

import lombok.Data;

@Data
public class TheatreDTO {

	private Long id;
	private String theatreName;
	private String theatreLocation;
	private Integer theatreCapacity;
	private String theatreScreenType;
}
