import axios from "axios";

export const fetchWeatherByCityAndDate = async (city, date) => {
  try {
    // Get today's date properly
    const todayObj = new Date();
    const selectedDateObj = new Date(date);

    // Remove time part
    todayObj.setHours(0, 0, 0, 0);
    selectedDateObj.setHours(0, 0, 0, 0);

    // Step 1: Get coordinates
    const geo = await axios.get(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
    );

    if (!geo.data.results || geo.data.results.length === 0) {
      return { temperature: null };
    }

    const { latitude, longitude, name } = geo.data.results[0];

    // 🔵 PAST DATE → Archive API
    if (selectedDateObj < todayObj) {
      const archive = await axios.get(
        `https://archive-api.open-meteo.com/v1/archive?latitude=${latitude}&longitude=${longitude}&start_date=${date}&end_date=${date}&daily=temperature_2m_max,temperature_2m_min&timezone=auto`
      );

      const daily = archive.data.daily;

      if (!daily || !daily.time.includes(date)) {
        return { temperature: null };
      }

      const index = daily.time.indexOf(date);

      return {
        city: name,
        temperature: daily.temperature_2m_max[index],
        minTemp: daily.temperature_2m_min[index],
        humidity: "N/A",
        windSpeed: "N/A",
        condition: "Historical Data"
      };
    }

    // 🔵 TODAY + FUTURE (Forecast API)
    const forecast = await axios.get(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=7`
    );

    const daily = forecast.data.daily;

    if (!daily || !daily.time.includes(date)) {
      return { temperature: null };
    }

    const index = daily.time.indexOf(date);

    return {
      city: name,
      temperature: daily.temperature_2m_max[index],
      minTemp: daily.temperature_2m_min[index],
      humidity: "N/A",
      windSpeed: "N/A",
      condition: "Forecast Data"
    };

  } catch (error) {
    console.error("Weather error:", error);
    return { temperature: null };
  }
};