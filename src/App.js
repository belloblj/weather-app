import React, { useState } from "react";
import WeatherList from "./components/WeatherList/WeatherList";
import weatherData from "./data/locations.json";
import "./App.css";

// Main App component
function App() {
  const [search, setSearch] = useState("");
// Filter weather data based on search input
  const filteredData =
    search.trim() === ""
      ? weatherData.filter((item) => item.city === "New York") //added a default city (New York) when the search box is empty for better user experience
      : weatherData.filter((item) =>
          item.city.toLowerCase().includes(search.toLowerCase()),
        );

  //weather-background/icons used better UI and user experience
  const getBackgroundImage = () => {
    const current = filteredData[0]; // Get the first matching city (New York on load)
    if (!current) return ""; // Default background
    switch (current.weather.toLowerCase()) {
      case "sunny":
        return "url('/backgrounds/sunny.svg')";
      case "rainy":
        return "url('/backgrounds/rainy.svg')";
      case "cloudy":
        return "url('/backgrounds/cloudy.svg')";
      default:
        return "url('/backgrounds/sunny.svg')";
    }
  };
  //applying background image based on weather condition and added fade-in effect for better user experience
  return (
    <div
      className="App fade-in"
      style={{
        backgroundImage: getBackgroundImage(),
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
      }}
    >
      {/* Search box for filtering locations */}
      <header className="App-header">
        <input
          type="text"
          placeholder="Search locations..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-box"
        />
      </header>
      { /* Render the WeatherList component with filtered data */ }
      <WeatherList data={filteredData} />
    </div>
  );
}

export default App;
