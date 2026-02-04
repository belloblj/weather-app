import React from "react";
import WeatherDisplay from "../WeatherDisplay/WeatherDisplay";
import "./WeatherList.css";

// WeatherList component to render a list of WeatherDisplay components
function WeatherList({ data }) {
  return (
    <div className="weather-list">
      {data.map((item) => (
        <WeatherDisplay
          key={item.city}
          city={item.city}
          temperature={item.temperature}
          weather={item.weather}
        />
        
      ))}
    </div>
  );
}

export default WeatherList;
