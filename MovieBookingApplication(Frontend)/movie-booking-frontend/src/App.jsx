
import SeatSelection from "./pages/SeatSelection";
import { useState, useEffect } from "react";

import {
  Routes,
  Route,
  Link
} from "react-router-dom";

import {
  Search,
  MapPin,
  Film,
  Ticket,
  User,
  Play,
  ChevronRight,
  Menu
} from "lucide-react";

import Login from "./pages/Login";
import Register from "./pages/Register";
import MovieDetails from "./pages/MovieDetails";
import BookingSummary from "./pages/BookingSummary";
import MyBookings from "./pages/MyBookings";

import { getAllMovies } from "./services/api";

import "./index.css";

/* =========================
   HOME PAGE
========================= */

function Home() {

  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [username, setUsername] = useState(
    localStorage.getItem("username")
  );

  const [token, setToken] = useState(
    localStorage.getItem("token")
  );

  /* FETCH MOVIES FROM BACKEND */

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {

    try {

      setLoading(true);
      setError("");

      const response = await getAllMovies();

      setMovies(response.data);

    } catch (err) {

      console.error("Movie fetching error:", err);

      setError(
        "Unable to load movies. Please check your backend connection."
      );

    } finally {

      setLoading(false);

    }

  };

  /* SEARCH MOVIES */

  const filteredMovies = movies.filter((movie) =>
    movie.name?.toLowerCase().includes(search.toLowerCase())
  );

  /* LOGOUT */

  const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("username");
    localStorage.removeItem("roles");

    setToken(null);
    setUsername(null);

  };

  return (

    <div className="app">

      {/* =========================
          NAVIGATION BAR
      ========================= */}

      <nav className="navbar">

        <Link to="/" className="logo">

          <Film size={29} />

          <span>
            CINE<span className="red">BOOK</span>
          </span>

        </Link>

        <div className="nav-links">

          <a href="#home">Home</a>

          <a href="#movies">Movies</a>

          <a href="#about">About</a>

        </div>

        <div className="nav-actions">

          <button className="location-btn">

            <MapPin size={17} />

            Pune

          </button>

          {token ? (

            <>

              <span className="welcome-user">
                Hi, {username}
              </span>

              {/* MY BOOKINGS LINK */}

              <Link
                to="/my-bookings"
                className="login-btn"
              >

                <Ticket size={17} />

                My Bookings

              </Link>

              {/* LOGOUT BUTTON */}

              <button
                className="login-btn"
                onClick={handleLogout}
              >

                Logout

              </button>

            </>

          ) : (

            <Link
              to="/login"
              className="login-btn"
            >

              <User size={17} />

              Login

            </Link>

          )}

        </div>

        <Menu className="mobile-menu" />

      </nav>

      {/* =========================
          HERO SECTION
      ========================= */}

      <section className="hero" id="home">

        <div className="hero-content">

          <span className="hero-tag">
            YOUR CINEMA EXPERIENCE
          </span>

          <h1>
            Movies are better
            <br />
            on the <span>BIG SCREEN.</span>
          </h1>

          <p>
            Discover the latest blockbusters, explore your
            favourite movies and book your seats in just a few clicks.
          </p>

          <div className="hero-buttons">

            <a href="#movies" className="primary-btn">

              <Ticket size={19} />

              Explore Movies

            </a>

            <a href="#movies" className="secondary-btn">

              <Play size={18} />

              Discover

            </a>

          </div>

          {/* HERO STATISTICS */}

          <div className="hero-stats">

            <div>
              <h3>{movies.length}+</h3>
              <span>Movies</span>
            </div>

            <div>
              <h3>Online</h3>
              <span>Booking</span>
            </div>

            <div>
              <h3>Easy</h3>
              <span>Experience</span>
            </div>

          </div>

        </div>

        {/* HERO VISUAL */}

        <div className="hero-visual">

          <div className="hero-circle"></div>

          <div className="hero-poster">

            <span className="hero-emoji">🎬</span>

            <span className="hero-poster-label">
              THE MAGIC OF CINEMA
            </span>

          </div>

        </div>

      </section>

      {/* =========================
          MOVIES SECTION
      ========================= */}

      <section
        className="movies-section"
        id="movies"
      >

        {/* SECTION HEADING */}

        <div className="section-heading">

          <div>

            <span className="section-label">
              FIND YOUR NEXT FAVOURITE
            </span>

            <h2>Now Showing</h2>

            <p>
              Explore movies available in our database.
            </p>

          </div>

          {/* SEARCH BAR */}

          <div className="search-box">

            <Search size={19} />

            <input
              type="text"
              placeholder="Search movies..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

          </div>

        </div>

        {/* LOADING MESSAGE */}

        {loading && (

          <div className="movie-message">
            Loading movies...
          </div>

        )}

        {/* ERROR MESSAGE */}

        {!loading && error && (

          <div className="movie-message error-message">

            {error}

            <button onClick={fetchMovies}>
              Try Again
            </button>

          </div>

        )}

        {/* MOVIE CARDS */}

        {!loading && !error && (

          <div className="movie-grid">

            {filteredMovies.map((movie, index) => (

              <Link
                to={`/movies/${movie.id}`}
                state={{ movie }}
                className="movie-card movie-card-link"
                key={movie.id}
              >

                {/* MOVIE POSTER */}

                <div
                  className={`movie-poster poster-${(index % 5) + 1}`}
                >

                  <Film
                    className="movie-symbol"
                    size={75}
                  />

                  <span className="movie-id">
                    #{movie.id}
                  </span>

                </div>

                {/* MOVIE INFORMATION */}

                <div className="movie-info">

                  <span className="movie-genre">
                    {movie.genre || "Movie"}
                  </span>

                  <h3>
                    {movie.name}
                  </h3>

                  <p>
                    {movie.language || "Language unavailable"}
                  </p>

                  <p className="movie-duration">

                    {movie.duration
                      ? `${movie.duration} minutes`
                      : "Duration unavailable"}

                  </p>

                  {/* VIEW DETAILS BUTTON */}

                  <div className="book-btn">

                    View Details

                    <ChevronRight size={17} />

                  </div>

                </div>

              </Link>

            ))}

          </div>

        )}

        {/* NO MOVIES FOUND */}

        {!loading && !error && filteredMovies.length === 0 && (

          <div className="empty-message">

            {movies.length === 0
              ? "No movies are available in the database yet."
              : "No movies found. Try another search."
            }

          </div>

        )}

      </section>

      {/* =========================
          FOOTER
      ========================= */}

      <footer id="about">

        <div className="logo">

          <Film size={25} />

          <span>
            CINE<span className="red">BOOK</span>
          </span>

        </div>

        <p>
          Your next movie experience starts here.
        </p>

        <p className="copyright">
          © 2026 CineBook. All rights reserved.
        </p>

      </footer>

    </div>

  );

}

/* =========================
   MAIN APP ROUTES
========================= */

function App() {

  return (

    <Routes>

      {/* HOME PAGE */}

      <Route
        path="/"
        element={<Home />}
      />

      {/* LOGIN PAGE */}

      <Route
        path="/login"
        element={<Login />}
      />

      {/* REGISTRATION PAGE */}

      <Route
        path="/register"
        element={<Register />}
      />

      {/* MOVIE DETAILS PAGE */}

      <Route
        path="/movies/:id"
        element={<MovieDetails />}
      />

      {/* SEAT SELECTION PAGE */}

      <Route
        path="/seat-selection"
        element={<SeatSelection />}
      />

      {/* BOOKING SUMMARY PAGE */}

      <Route
        path="/booking-summary"
        element={<BookingSummary />}
      />

      {/* MY BOOKINGS PAGE */}

      <Route
        path="/my-bookings"
        element={<MyBookings />}
      />

    </Routes>

  );

}

export default App;
