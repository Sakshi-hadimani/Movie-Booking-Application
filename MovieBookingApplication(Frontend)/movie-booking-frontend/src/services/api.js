
import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json"
  }
});

// Automatically attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Register user
export const registerUser = (userData) => {
  return api.post("/auth/registernormaluser", userData);
};

// Login user
export const loginUser = (loginData) => {
  return api.post("/auth/login", loginData);
};

// Get all movies
export const getAllMovies = () => {
  return api.get("/movies/get-all-movies");
};

// Get shows by movie ID
export const getShowsByMovie = (movieId) => {
  return api.get(`/show/get-shows-by-movie/${movieId}`);
};



export const getShowBookings = (showId) =>
  api.get(`/booking/getshowbookings/${showId}`);

export const createBooking = (bookingData) =>
  api.post("/booking/createbooking", bookingData);

export default api;