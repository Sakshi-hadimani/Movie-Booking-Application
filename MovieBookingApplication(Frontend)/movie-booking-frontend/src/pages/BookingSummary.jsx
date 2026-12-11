
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  Film,
  MapPin,
  Calendar,
  Ticket,
  Armchair,
  CreditCard,
  Clock,
  CheckCircle,
  Home,
  Clapperboard,
  Download,
  QrCode
} from "lucide-react";

import QRCode from "qrcode";
import { jsPDF } from "jspdf";

import "./BookingSummary.css";

function BookingSummary() {
  const location = useLocation();
  const navigate = useNavigate();

  const [confirmed, setConfirmed] = useState(false);
  const [qrCode, setQrCode] = useState("");

  const {
    movie,
    show,
    selectedSeats,
    totalAmount
  } = location.state || {};

  const [ticketReference] = useState(
    () => `CINE-${Date.now()}-${Math.floor(Math.random() * 9000 + 1000)}`
  );

  const movieName =
    movie?.name ||
    movie?.movieName ||
    show?.movie?.name ||
    show?.movie?.movieName ||
    "Movie";

  const theatreName =
    show?.theatre?.theatreName || "Not available";

  const theatreLocation =
    show?.theatre?.theatreLocation || "Location unavailable";

  const showDate = show?.showTime
    ? new Date(show.showTime).toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
      })
    : "Not available";

  const showTime = show?.showTime
    ? new Date(show.showTime).toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit"
      })
    : "Not available";

  const price = Number(show?.price) || 0;

  const calculatedTotal =
    (selectedSeats?.length || 0) * price;

  // Generate QR code for the preview ticket
  useEffect(() => {
    if (!confirmed || !show || !selectedSeats?.length) return;

    const ticketData = {
      reference: ticketReference,
      movie: movieName,
      theatre: theatreName,
      date: showDate,
      time: showTime,
      seats: selectedSeats,
      amount: calculatedTotal,
      status: "PREVIEW ONLY"
    };

    QRCode.toDataURL(JSON.stringify(ticketData), {
      width: 220,
      margin: 2,
      errorCorrectionLevel: "H"
    })
      .then(setQrCode)
      .catch((error) => {
        console.error("QR code generation failed:", error);
      });

  }, [
    confirmed,
    ticketReference,
    movieName,
    theatreName,
    showDate,
    showTime,
    selectedSeats,
    calculatedTotal
  ]);

  const handleConfirmation = () => {
    setConfirmed(true);
  };

  // Download ticket as PDF
  const handleDownloadTicket = () => {
    const doc = new jsPDF();

    doc.setFontSize(22);
    doc.text("CINEBOOK - MOVIE TICKET", 20, 20);

    doc.setFontSize(11);
    doc.text("PREVIEW ONLY - NOT A VALID BOOKING", 20, 30);

    doc.setFontSize(12);

    doc.text(`Ticket Reference: ${ticketReference}`, 20, 45);
    doc.text(`Movie: ${movieName}`, 20, 58);
    doc.text(`Theatre: ${theatreName}`, 20, 71);
    doc.text(`Location: ${theatreLocation}`, 20, 84);
    doc.text(`Date: ${showDate}`, 20, 97);
    doc.text(`Time: ${showTime}`, 20, 110);
    doc.text(`Seats: ${selectedSeats.join(", ")}`, 20, 123);
    doc.text(`Number of Tickets: ${selectedSeats.length}`, 20, 136);

    doc.setFontSize(16);
    doc.text(`Total Amount: Rs. ${calculatedTotal.toFixed(2)}`, 20, 153);

    if (qrCode) {
      doc.addImage(qrCode, "PNG", 20, 165, 55, 55);
      doc.setFontSize(10);
      doc.text("Scan for preview ticket details", 20, 225);
    }

    doc.setFontSize(9);
    doc.text(
      "This is a frontend demonstration. No booking or payment has been completed.",
      20,
      245
    );

    doc.save(`CineBook-${ticketReference}.pdf`);
  };

  if (!show || !selectedSeats?.length) {
    return (
      <div className="booking-summary-page">
        <div className="summary-error">
          <Ticket size={45} />
          <h2>Booking Details Not Found</h2>
          <p>Please select a movie and seats again.</p>

          <button onClick={() => navigate("/")}>
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  // TICKET CONFIRMATION PREVIEW
  if (confirmed) {
    return (
      <div className="booking-summary-page">
        <div className="confirmation-container">

          <div className="confirmation-success-icon">
            <CheckCircle size={55} />
          </div>

          <span className="confirmation-label">
            CINEBOOK PREVIEW
          </span>

          <h1>Your Ticket Preview Is Ready!</h1>

          <p className="confirmation-description">
            Review your ticket details below. This is a frontend
            preview, not a confirmed booking.
          </p>

          <div className="confirmation-ticket">

            <div className="confirmation-ticket-header">
              <div className="confirmation-logo">
                <Film size={24} />
                <span>
                  CINE<span className="red">BOOK</span>
                </span>
              </div>

              <span className="ticket-preview-badge">
                PREVIEW ONLY
              </span>
            </div>

            <div className="confirmation-ticket-body">

              <span className="ticket-movie-label">
                MOVIE
              </span>

              <h2>{movieName}</h2>

              <div className="ticket-reference">
                <span>PREVIEW TICKET REFERENCE</span>
                <strong>{ticketReference}</strong>
              </div>

              <div className="confirmation-ticket-details">

                <div>
                  <span>Theatre</span>
                  <strong>{theatreName}</strong>
                </div>

                <div>
                  <span>Date</span>
                  <strong>{showDate}</strong>
                </div>

                <div>
                  <span>Time</span>
                  <strong>{showTime}</strong>
                </div>

                <div>
                  <span>Tickets</span>
                  <strong>{selectedSeats.length}</strong>
                </div>

              </div>

              <div className="confirmation-seats">
                <span>YOUR SEATS</span>

                <div>
                  {selectedSeats.map((seat) => (
                    <strong key={seat}>{seat}</strong>
                  ))}
                </div>
              </div>

              <div className="confirmation-total">
                <span>Total Amount</span>
                <strong>
                  ₹{calculatedTotal.toFixed(2)}
                </strong>
              </div>

              {/* QR CODE */}
              <div className="confirmation-qr-section">
                <QrCode size={23} />
                <h3>Ticket QR Code</h3>

                {qrCode ? (
                  <img
                    src={qrCode}
                    alt="Preview ticket QR code"
                  />
                ) : (
                  <p>Generating QR code...</p>
                )}

                <small>
                  For demonstration only. Not valid for entry.
                </small>
              </div>

            </div>
          </div>

          <div className="confirmation-warning">
            <CreditCard size={19} />
            <p>
              No payment has been collected and no booking
              has been saved in the backend.
            </p>
          </div>

          <div className="confirmation-actions">

            <button
              className="download-ticket-button"
              onClick={handleDownloadTicket}
            >
              <Download size={19} />
              Download Ticket PDF
            </button>

            <button
              className="confirmation-home-button"
              onClick={() => navigate("/")}
            >
              <Home size={18} />
              Back to Home
            </button>

          </div>

        </div>
      </div>
    );
  }

  // BOOKING SUMMARY
  return (
    <div className="booking-summary-page">

      <div className="booking-summary-container">

        <button
          className="summary-back-button"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={18} />
          Back to Seat Selection
        </button>

        <div className="summary-heading">
          <span className="summary-top-label">
            ALMOST THERE!
          </span>

          <h1>Booking Summary</h1>

          <p>
            Review your movie tickets before proceeding.
          </p>
        </div>

        <div className="summary-card">

          <div className="summary-movie">
            <div className="summary-movie-icon">
              <Clapperboard size={35} />
            </div>

            <div>
              <span className="summary-movie-label">
                SELECTED MOVIE
              </span>

              <h2>{movieName}</h2>
              <p>CineBook Movie Experience</p>
            </div>
          </div>

          <div className="summary-divider"></div>

          <div className="summary-section-heading">
            <h3>Show Details</h3>
          </div>

          <div className="summary-details-grid">

            <div className="summary-detail">
              <MapPin size={20} />

              <div>
                <span>Theatre</span>
                <strong>{theatreName}</strong>
                <small>{theatreLocation}</small>
              </div>
            </div>

            <div className="summary-detail">
              <Calendar size={20} />

              <div>
                <span>Show Date</span>
                <strong>{showDate}</strong>
              </div>
            </div>

            <div className="summary-detail">
              <Clock size={20} />

              <div>
                <span>Show Time</span>
                <strong>{showTime}</strong>
              </div>
            </div>

            <div className="summary-detail">
              <Ticket size={20} />

              <div>
                <span>Number of Tickets</span>
                <strong>{selectedSeats.length} Tickets</strong>
              </div>
            </div>

          </div>

          <div className="summary-divider"></div>

          <div className="selected-seat-section">
            <div className="selected-seat-heading">
              <Armchair size={21} />
              <h3>Your Selected Seats</h3>
            </div>

            <div className="selected-seat-tags">
              {selectedSeats.map((seat) => (
                <span key={seat}>{seat}</span>
              ))}
            </div>
          </div>

          <div className="summary-divider"></div>

          <div className="price-breakdown">
            <h3>Price Details</h3>

            <div className="price-row">
              <span>Ticket Price</span>
              <span>₹{price.toFixed(2)}</span>
            </div>

            <div className="price-row">
              <span>Number of Tickets</span>
              <span>{selectedSeats.length}</span>
            </div>

            <div className="price-row total-row">
              <strong>Total Amount</strong>
              <strong>
                ₹{calculatedTotal.toFixed(2)}
              </strong>
            </div>
          </div>

          <div className="summary-note">
            <CreditCard size={20} />
            <p>
              This is a booking preview. Actual payment
              and booking confirmation are not enabled yet.
            </p>
          </div>

          <button
            className="confirm-booking-button"
            onClick={handleConfirmation}
          >
            <CheckCircle size={19} />
            Confirm Booking
          </button>

          <p className="summary-secure-text">
            Review your details before continuing.
          </p>

        </div>
      </div>
    </div>
  );
}

export default BookingSummary;
