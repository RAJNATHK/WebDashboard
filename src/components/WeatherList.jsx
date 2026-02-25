import WeatherCard from "./WeatherCard";
const WeatherList = ({ weatherData }) => {

    if (!Array.isArray(weatherData) || weatherData.length === 0) {
        return <p className="status-msg">No weather data available.</p>;
    }

    return (
        <div className="weather-list">
            {weatherData.map((item, index) => (
              
                <WeatherCard
                    key={`${item?.city || "unknown"}-${item?.temperature ?? index}`}
                    data={item}
                />
            ))}
        </div>
    );
};

export default WeatherList;
