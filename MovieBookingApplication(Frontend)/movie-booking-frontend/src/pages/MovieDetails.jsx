
import React, { useEffect, useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
  useParams
} from "react-router-dom";

import {
  Film,
  Clock,
  Calendar,
  Globe,
  Ticket,
  ArrowLeft,
  MapPin,
  Monitor,
  Users,
  CheckCircle,
  RefreshCw
} from "lucide-react";

import { getAllMovies, getShowsByMovie } from "../services/api";

function MovieDetails() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(location.state?.movie || null);
  const [shows, setShows] = useState([]);
  const [selectedShow, setSelectedShow] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        setLoading(true);
        setError("");

        let movieData = location.state?.movie || null;

        if (!movieData) {
          const movieResponse = await getAllMovies();

          movieData = movieResponse.data.find(
            (item) => String(item.id) === String(id)
          );
        }

        if (!movieData) {
          setError("Movie not found.");
          return;
        }

        setMovie(movieData);

        const showResponse = await getShowsByMovie(id);
        setShows(showResponse.data || []);

      } catch (err) {
        console.error("Error fetching movie details:", err);
        setError("Unable to load movie details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchMovieDetails();
  }, [id, location.state]);

  // Group shows according to theatre
  const groupedShows = shows.reduce((groups, show) => {
    const theatreId = show.theatre?.id;

    if (!theatreId) return groups;

    if (!groups[theatreId]) {
      groups[theatreId] = {
        theatre: show.theatre,
        shows: []
      };
    }

    groups[theatreId].shows.push(show);

    return groups;
  }, {});

  const handleShowSelection = (show) => {
    setSelectedShow(show);
  };

  const handleContinue = () => {
    if (!selectedShow) {
      alert("Please select a show first.");
      return;
    }

    navigate("/seat-selection", {
      state: {
        movie: movie,
        show: selectedShow
      }
    });
  };

  if (loading) {
    return (
      <div className="movie-details-loading">
        <RefreshCw className="loading-icon" />
        <p>Loading movie details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="movie-details-error">
        <p>{error}</p>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="movie-details-error">
        <p>Movie details are unavailable.</p>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="movie-details-page">

      <div className="movie-details-container">

        <Link to="/" className="back-link">
          <ArrowLeft size={18} />
          Back to Movies
        </Link>

        <div className="movie-details-content">

          <div className="movie-poster-section">
            {movie.posterUrl ? (
              <img
                src={movie.posterUrl}
                alt={movie.movieName}
                className="movie-details-poster"
              />
            ) : (
              <div className="movie-poster-placeholder">
                <Film size={60} />
                <p>No Poster Available</p>
              </div>
            )}
          </div>

          <div className="movie-info-section">

            <h1>{movie.movieName}</h1>

            <div className="movie-meta">

              {movie.genre && (
                <span>
                  <Film size={16} />
                  {movie.genre}
                </span>
              )}

              {movie.duration && (
                <span>
                  <Clock size={16} />
                  {movie.duration}
                </span>
              )}

              {movie.language && (
                <span>
                  <Globe size={16} />
                  {movie.language}
                </span>
              )}

              {movie.releaseDate && (
                <span>
                  <Calendar size={16} />
                  {movie.releaseDate}
                </span>
              )}

            </div>

            <h3>About the Movie</h3>

            <p className="movie-description">
              {movie.description || "No description available."}
            </p>

            <div className="movie-extra-info">

              {movie.director && (
                <p>
                  <strong>Director:</strong> {movie.director}
                </p>
              )}

              {movie.cast && (
                <p>
                  <strong>Cast:</strong>{" "}
                  {Array.isArray(movie.cast)
                    ? movie.cast.join(", ")
                    : movie.cast}
                </p>
              )}

            </div>

          </div>

        </div>

        <div className="show-selection-section">

          <div className="show-section-heading">
            <h2>Available Shows</h2>
            <p>Select your preferred theatre and show timing.</p>
          </div>

          {shows.length === 0 ? (
            <div className="no-shows-message">
              <Ticket size={35} />
              <h3>No Shows Available</h3>
              <p>There are currently no shows available for this movie.</p>
            </div>
          ) : (
            Object.values(groupedShows).map((group) => (

              <div className="theatre-card" key={group.theatre.id}>

                <div className="theatre-info">

                  <div className="theatre-icon">
                    <Monitor size={25} />
                  </div>

                  <div>
                    <h3>{group.theatre.theatreName}</h3>

                    <p>
                      <MapPin size={15} />
                      {group.theatre.theatreLocation}
                    </p>

                    <p>
                      <Monitor size={15} />
                      {group.theatre.theatreScreenType}
                    </p>

                    <p>
                      <Users size={15} />
                      Capacity: {group.theatre.theatreCapacity}
                    </p>
                  </div>

                </div>

                <div className="show-times">

                  {group.shows.map((show) => {

                    const showTime = show.showTime
                      ? new Date(show.showTime).toLocaleString("en-IN", {
                          dateStyle: "medium",
                          timeStyle: "short"
                        })
                      : "Time unavailable";

                    const isSelected = selectedShow?.id === show.id;

                    return (
                      <button
                        key={show.id}
                        className={`show-time-button ${
                          isSelected ? "selected" : ""
                        }`}
                        onClick={() => handleShowSelection(show)}
                      >

                        <span>{showTime}</span>

                        <strong>
                          ₹{Number(show.price || 0).toFixed(2)}
                        </strong>

                        {isSelected && (
                          <CheckCircle size={16} />
                        )}

                      </button>
                    );
                  })}

                </div>

              </div>

            ))
          )}

        </div>

        {selectedShow && (
          <div className="selected-show-summary">

            <div>
              <h3>Selected Show</h3>

              <p>
                {selectedShow.theatre?.theatreName}
              </p>

              <p>
                {new Date(selectedShow.showTime).toLocaleString("en-IN", {
                  dateStyle: "medium",
                  timeStyle: "short"
                })}
              </p>
            </div>

            <div>
              <p>Ticket Price</p>
              <h2>
                ₹{Number(selectedShow.price || 0).toFixed(2)}
              </h2>
            </div>

          </div>
        )}

        <div className="continue-booking-section">

          <button
            className="continue-booking-button"
            onClick={handleContinue}
            disabled={!selectedShow}
          >
            <Ticket size={19} />
            Continue to Seat Selection
          </button>

        </div>

      </div>

    </div>
  );
}

export default MovieDetails;
