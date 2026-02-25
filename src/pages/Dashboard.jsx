import { useState } from "react";
import Header from "../components/Header";
import WeatherCard from "../components/WeatherCard";
import { fetchWeatherByCityAndDate } from "../services/api";

const Dashboard = () => {
  const [city, setCity] = useState("");
  const [date, setDate] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchWeather = async () => {
    if (!city.trim() || !date) {
      setError("Please enter both city and date.");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const data = await fetchWeatherByCityAndDate(city, date);

      if (!data || data.temperature === null) {
        setError("Weather data not available for selected date.");
      } else {
        setWeather(data);
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }

    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      searchWeather();
    }
  };

  return (
    <div className="dashboard">
      <Header />

      <main className="main">
        <div className="search-box">
          <input
            className="search-input"
            placeholder="Enter city (e.g. Chennai)"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={handleKeyPress}
          />

          <input
            type="date"
            className="search-input"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <button className="search-btn" onClick={searchWeather}>
            {loading ? "Searching..." : "Search"}
          </button>
        </div>

        {loading && (
          <p className="status-msg">Fetching weather data...</p>
        )}

        {error && !loading && (
          <p className="error-msg">{error}</p>
        )}

        {weather && !loading && !error && (
          <div className="weather-list">
            <WeatherCard data={weather} />
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;