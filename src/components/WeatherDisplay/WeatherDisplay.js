import React from "react";
import "./WeatherDisplay.css";
import sunnyBg from "../../backgrounds/sunny.svg";
import cloudyBg from "../../backgrounds/cloudy.svg";
import rainyBg from "../../backgrounds/rainy.svg";

// WeatherDisplay component to show individual weather details
function WeatherDisplay({ city, temperature, weather }) {
// Determine background image based on weather condition
  const getCardBackground = () => {
    switch (weather.toLowerCase()) {
      case "sunny":
        return sunnyBg;
      case "cloudy":
        return cloudyBg;
      case "rainy":
        return rainyBg;
      default:
        return sunnyBg;
    }
  };
// Render weather card with dynamic background
  return (
    <div
      className="weather-card"
      style={{
        backgroundImage: `url(${getCardBackground()})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "80px",
        backgroundPosition: "top right",
      }}
    >
       {/* Display city, temperature, and weather condition */}
      <h2>{city}</h2>
      <p>Temperature: {temperature}</p>
      <p>Weather: {weather}</p>
    </div>
  );
}

export default WeatherDisplay;