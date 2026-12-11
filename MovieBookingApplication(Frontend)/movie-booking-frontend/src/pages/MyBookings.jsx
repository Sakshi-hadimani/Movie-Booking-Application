
import React from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  Ticket,
  Film,
  CalendarDays,
  Clock,
  Armchair,
  Search,
  Popcorn,
  ShieldCheck
} from "lucide-react";

import "./MyBookings.css";

function MyBookings() {

  const navigate = useNavigate();

  const username = localStorage.getItem("username");

  return (

    <div className="my-bookings-page">

      <div className="my-bookings-container">

        {/* BACK BUTTON */}

        <button
          className="my-bookings-back"
          onClick={() => navigate("/")}
        >
          <ArrowLeft size={18} />
          Back to Home
        </button>

        {/* PAGE HEADING */}

        <div className="my-bookings-heading">

          <div className="my-bookings-icon">
            <Ticket size={30} />
          </div>

          <div>
            <h1>My Bookings</h1>

            <p>
              Welcome{username ? `, ${username}` : ""}! 
              Manage your movie ticket bookings here.
            </p>
          </div>

        </div>

        {/* BOOKING STATISTICS */}

        <div className="booking-stats">

          <div className="booking-stat-card">

            <div className="stat-icon">
              <Ticket size={22} />
            </div>

            <div>
              <h3>0</h3>
              <p>Total Bookings</p>
            </div>

          </div>

          <div className="booking-stat-card">

            <div className="stat-icon">
              <CalendarDays size={22} />
            </div>

            <div>
              <h3>0</h3>
              <p>Upcoming Movies</p>
            </div>

          </div>

          <div className="booking-stat-card">

            <div className="stat-icon">
              <ShieldCheck size={22} />
            </div>

            <div>
              <h3>0</h3>
              <p>Completed Bookings</p>
            </div>

          </div>

        </div>

        {/* BOOKING TABS */}

        <div className="booking-tabs">

          <button className="active-tab">
            All Bookings
          </button>

          <button disabled>
            Upcoming
          </button>

          <button disabled>
            Completed
          </button>

          <button disabled>
            Cancelled
          </button>

        </div>

        {/* EMPTY BOOKING STATE */}

        <div className="bookings-empty-card">

          <div className="empty-ticket-icon">
            <Popcorn size={48} />
          </div>

          <span className="empty-booking-label">
            YOUR CINEMA JOURNEY STARTS HERE
          </span>

          <h2>No Bookings Yet!</h2>

          <p>
            You haven't booked any movie tickets yet.
            Explore the latest movies, choose your favourite
            show and reserve your seats.
          </p>

          {/* BOOKING FEATURES */}

          <div className="empty-booking-features">

            <div>
              <Film size={20} />
              <span>Movie Details</span>
            </div>

            <div>
              <CalendarDays size={20} />
              <span>Show Date</span>
            </div>

            <div>
              <Clock size={20} />
              <span>Show Timing</span>
            </div>

            <div>
              <Armchair size={20} />
              <span>Seat Numbers</span>
            </div>

          </div>

          {/* EXPLORE BUTTON */}

          <Link
            to="/"
            className="explore-movies-button"
          >
            <Search size={18} />
            Explore Movies
          </Link>

        </div>

        {/* INFORMATION NOTE */}

        <div className="my-bookings-note">

          <Ticket size={19} />

          <p>
            Booking history will appear here once the booking
            history API is connected to your logged-in account.
          </p>

        </div>

        {/* FOOTER */}

        <div className="my-bookings-footer">
          <Film size={19} />
          <span>
            CINE<span className="red">BOOK</span>
          </span>
          <p>Your next movie experience starts here.</p>
        </div>

      </div>

    </div>

  );

}

export default MyBookings;
