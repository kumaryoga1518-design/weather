import React, { useState } from "react";
import "./App.css"; // optional styling

function App() {
  // State variables
  const [city, setCity] = useState("");          // input city name
  const [weather, setWeather] = useState(null);  // weather data
  const [loading, setLoading] = useState(false); // loader state
  const [error, setError] = useState("");        // error message

  // Function to fetch weather data
  const fetchWeather = async () => {
    if (!city) {
      setError("Please enter a city name");
      return;
    }

    setLoading(true);   // show loader
    setError("");       // reset error
    setWeather(null);   // reset old data

    try {
      const apiKey = "d7949a2c78a90180075839e6099dbb6d"; // replace with your OpenWeatherMap API key
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );

      if (!response.ok) {
        throw new Error("City not found");
      }

      const data = await response.json();
      setWeather(data); // save weather data
    } catch (err) {
      setError(err.message); // handle invalid city
    } finally {
      setLoading(false); // hide loader
    }
  };

  return (
    <div className="App">
      <h1>🌤 Weather Application</h1>

      {/* Input field */}
      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      {/* Button */}
      <button onClick={fetchWeather}>Get Weather</button>

      {/* Loader */}
      {loading && <p>Loading...</p>}

      {/* Error message */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Weather data */}
      {weather && (
        <div className="weather-info">
          <h2>{weather.name}, {weather.sys.country}</h2>
          <p>🌡 Temperature: {weather.main.temp} °C</p>
          <p>💧 Humidity: {weather.main.humidity} %</p>
          <p>☁ Condition: {weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}

export default App;