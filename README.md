# 🎬 Movie Ticket Booking Application

A full-stack Movie Ticket Booking Application developed using **Java, Spring Boot, React.js, and MySQL**. The application provides a user-friendly interface for browsing movies, exploring theatres and show timings, selecting seats, and viewing booking summaries.

## 🚀 Technologies Used

### Backend
- Java
- Spring Boot
- Spring MVC
- Spring Security
- Hibernate
- Spring Data JPA
- JWT Authentication
- MySQL
- REST APIs

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- React Router

### Tools
- Eclipse IDE
- Visual Studio Code
- MySQL Workbench
- Postman
- Git & GitHub
- Maven

## ✨ Features

### User Features
- User registration and login.
- JWT-based authentication and authorization.
- Browse available movies.
- View movie details.
- Explore theatres and show timings.
- Select available seats.
- Calculate ticket prices based on selected seats.
- View booking summary.
- Generate QR codes and downloadable PDF ticket previews.

### Backend Features
- RESTful API development using Spring Boot.
- Spring MVC request handling.
- Layered architecture using Controller, Service, and Repository layers.
- Database operations using Hibernate and Spring Data JPA.
- Secure authentication using Spring Security and JWT.
- Seat availability and duplicate seat validation.
- Booking status management (PENDING, CONFIRMED, CANCELLED).

## 🏗️ Application Architecture

The backend follows Spring MVC and layered architecture.

**Request Flow:**

Client → DispatcherServlet → Controller → Service → Repository → MySQL Database

The response follows the reverse flow back to the client.

The React frontend communicates with backend REST APIs using Axios.

## 📂 Project Structure

MovieBookingApplication/
│
├── MovieBookingApplication(Backend)/
│   └── src/
│       └── main/
│           ├── java/
│           └── resources/
│
└── MovieBookingApplication(Frontend)/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── services/
    │   ├── App.jsx
    │   └── main.jsx
    │
    ├── public/
    └── package.json
```

## 🗄️ Database

This application uses **MySQL** for storing application data.

## 🔮 Future Enhancements

- Payment gateway integration.
- Deployment of frontend and backend.


