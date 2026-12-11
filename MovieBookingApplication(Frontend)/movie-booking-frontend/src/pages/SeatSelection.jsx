
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getShowBookings } from "../services/api";
import "./SeatSelection.css";

function SeatSelection() {
  const location = useLocation();
  const navigate = useNavigate();

  const { movie, show } = location.state || {};

  const [bookedSeats, setBookedSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!show?.id) {
      setLoading(false);
      setError("Show details are missing. Please select a show again.");
      return;
    }

    const fetchBookedSeats = async () => {
      try {
        setLoading(true);
        const response = await getShowBookings(show.id);

        const occupiedSeats = response.data
          .filter(
            (booking) => booking.bookingStatus !== "CANCELLED"
          )
          .flatMap((booking) => booking.seatNumbers || []);

        setBookedSeats(occupiedSeats);
        setError("");
      } catch (err) {
        console.error("Error fetching booked seats:", err);
        setError("Unable to load booked seats. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchBookedSeats();
  }, [show]);

  if (!show) {
    return (
      <div className="seat-page">
        <div className="seat-error">
          Show details are missing. Please go back and select a show.
          <button onClick={() => navigate("/")}>Go Home</button>
        </div>
      </div>
    );
  }

  const capacity = Number(show.theatre?.theatreCapacity) || 0;
  const seatsPerRow = 10;
  const rowCount = Math.ceil(capacity / seatsPerRow);

  const seatLabels = [];

  for (let i = 0; i < capacity; i++) {
    const row = String.fromCharCode(65 + Math.floor(i / seatsPerRow));
    const number = (i % seatsPerRow) + 1;
    seatLabels.push(`${row}${number}`);
  }

  const toggleSeat = (seat) => {
    if (bookedSeats.includes(seat)) return;

    setSelectedSeats((previous) =>
      previous.includes(seat)
        ? previous.filter((item) => item !== seat)
        : [...previous, seat]
    );
  };

  const ticketPrice = Number(show.price) || 0;
  const totalAmount = selectedSeats.length * ticketPrice;

  const showDate = show.showTime
    ? new Date(show.showTime).toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short"
      })
    : "Not available";

  return (
    <div className="seat-page">
      <div className="seat-container">

        <button className="back-button" onClick={() => navigate(-1)}>
          ← Back to Movie Details
        </button>

        <div className="seat-heading">
          <h1>Select Your Seats</h1>
          <p>Choose your preferred seats for the show.</p>
        </div>

        <div className="movie-summary">
          <div>
            <h2>{movie?.movieName || show.movie?.movieName || "Movie"}</h2>
            <p>
              {show.theatre?.theatreName || "Theatre"}
            </p>
            <p>
              {show.theatre?.theatreLocation || ""}
            </p>
          </div>

          <div className="show-info">
            <p><strong>Show Timing</strong></p>
            <p>{showDate}</p>
            <p>Screen: {show.theatre?.theatreScreenType || "Standard"}</p>
          </div>

          <div className="price-info">
            <p>Ticket Price</p>
            <h2>₹{ticketPrice.toFixed(2)}</h2>
          </div>
        </div>

        <div className="seat-card">

          <div className="screen-area">
            <div className="screen-shape"></div>
            <p>SCREEN THIS WAY</p>
          </div>

          <div className="seat-legend">
            <span><i className="legend-seat available"></i> Available</span>
            <span><i className="legend-seat selected"></i> Selected</span>
            <span><i className="legend-seat booked"></i> Booked</span>
          </div>

          {loading ? (
            <p className="loading-text">Loading seat availability...</p>
          ) : error ? (
            <p className="error-text">{error}</p>
          ) : capacity <= 0 ? (
            <p className="error-text">Theatre seat capacity is unavailable.</p>
          ) : (
            <div className="seat-layout">
              {Array.from({ length: rowCount }, (_, rowIndex) => {
                const rowLabel = String.fromCharCode(65 + rowIndex);

                return (
                  <div className="seat-row" key={rowLabel}>
                    <span className="row-label">{rowLabel}</span>

                    {seatLabels
                      .slice(rowIndex * seatsPerRow, (rowIndex + 1) * seatsPerRow)
                      .map((seat) => {
                        const isBooked = bookedSeats.includes(seat);
                        const isSelected = selectedSeats.includes(seat);

                        return (
                          <button
                            key={seat}
                            className={`seat ${
                              isBooked
                                ? "booked"
                                : isSelected
                                ? "selected"
                                : "available"
                            }`}
                            disabled={isBooked}
                            onClick={() => toggleSeat(seat)}
                            title={seat}
                          >
                            {seat.slice(1)}
                          </button>
                        );
                      })}
                  </div>
                );
              })}
            </div>
          )}

          <div className="seat-note">
            <p>Rows are arranged alphabetically. Select any available seat.</p>
          </div>
        </div>

        <div className="booking-summary">
          <div>
            <p>Selected Seats</p>
            <h3>
              {selectedSeats.length > 0
                ? selectedSeats.join(", ")
                : "No seats selected"}
            </h3>
          </div>

          <div>
            <p>Total Tickets</p>
            <h3>{selectedSeats.length}</h3>
          </div>

          <div>
            <p>Total Amount</p>
            <h2>₹{totalAmount.toFixed(2)}</h2>
          </div>

          <button
            className="book-button"
            disabled={selectedSeats.length === 0 || loading || !!error}
            onClick={() =>
  navigate("/booking-summary", {
    state: {
      movie,
      show,
      selectedSeats,
      totalAmount
    }
  })
}
          >
            Continue
          </button>
        </div>

      </div>
    </div>
  );
}

export default SeatSelection;
