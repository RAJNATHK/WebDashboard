# Weather Dashboard – UI Intern Assessment

## Project Overview

This project is a simple Weather Dashboard built as part of the UI Intern assessment.
The application consumes a public weather API and displays live weather data for major Indian cities using a clean and responsive user interface.

The goal of the project is to demonstrate:

* API consumption
* Component-based UI development
* Clean project structure
* Error and loading state handling

---

# Technologies Used

Frontend

* React (Vite)
* JavaScript (ES6)
* CSS

API

* Public Weather API (Open Meteo)

---

# Project Structure

weather-ui-assessment

public
src
components
Header.jsx
WeatherCard.jsx
WeatherList.jsx

pages
Dashboard.jsx

services
api.js

App.jsx
main.jsx
styles.css

index.html
package.json

---

# Features

* Fetches real-time weather data from a public API
* Displays weather for multiple Indian cities
* Responsive card-based UI
* Loading state while data is being fetched
* Error handling with retry option
* Clean modular component structure

---

# How to Run the Project

### 1. Clone the Repository

git clone <your-repository-link>

### 2. Navigate to the Project

cd weather-ui-assessment

### 3. Install Dependencies

npm install

### 4. Run the Project

npm run dev

The app will run on:

http://localhost:5173

---

# API Used

Public weather API used to retrieve live weather data for cities.

Example API Source:
https://api.open-meteo.com/

Data retrieved:

* Temperature
* Humidity
* Wind Speed
* Weather Condition

---

# Author

Submitted for UI Internship Assessment.
