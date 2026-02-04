# weather-app
A simple, interactive weather application built with React, featuring dynamic search, weather‑based card backgrounds, smooth animations, and clean UI components.

## Overview
This project is a weather application that displays weather information for multiple cities using static JSON data. 
Users can search for cities, view weather details, and enjoy a polished UI with animated weather icons and hover effects.
The app demonstrates:
- Component‑based architecture
- Props and state management
- Conditional rendering
- Dynamic styling
- JSON data handling
- CSS animations and transitions

## Project Structure
```
weather-app/
│
├── public/
│   └── favicon.ico
│
├── src/
│   ├── backgrounds/
│   │   ├── sunny.svg
│   │   ├── cloudy.svg
│   │   └── rainy.svg
│   ├── components/
│   │   ├── WeatherDisplay/
│   │   │   ├── WeatherDisplay.js
│   │   │   └── WeatherDisplay.css
│   │   └── WeatherList/
│   │       ├── WeatherList.js
│   │       └── WeatherList.css
│   │
│   ├── data/
│   │   └── locations.json
│   │
│   ├── App.js
│   ├── App.css
│   └── index.js
│
└── README.md
```


## How the Application Works
This app has a Search pane, where a user can search for a city to know its temperature and weather condition.
The app is not connected to an API but it works with a JSON file. 
Onload when there is nothing entered in the search pane, the default displayed is New York.

### 1. Data Source
All weather data is stored in:
src/data/locations.json

``
Each entry includes:
{
  "city": "New York",
  "temperature": "22°C",
  "weather": "Sunny"
}
``

No external API is used — the app reads static JSON.

### 2. App.js — Main Logic
App.js handles:
- Search input
- Filtering logic
- Default city display (New York on load)
- Passing filtered data to components
Key behavior:
- When search is empty → only New York is shown
- When user types → matching cities appear

### 3. WeatherList.js — List Renderer
This component receives filtered data and maps through it:
```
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
```
It acts as a container for multiple weather cards.
Explain:
- Receives filtered data.
- Maps through each item.
- Renders a WeatherDisplay for each city.


### 4. WeatherDisplay.js — Weather Card
Each card displays:
- City name
- Temperature
- Weather condition
- A weather‑specific background icon
The background image is chosen dynamically:
```
function WeatherDisplay({ city, temperature, weather }) {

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
```
The icon appears in the top‑right corner with no repetition managed with this in-line styling
```
<div
      className="weather-card"
      style={{
        backgroundImage: `url(${getCardBackground()})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "80px",
        backgroundPosition: "top right",
      }}
    >
      <h2>{city}</h2>
      <p>Temperature: {temperature}</p>
      <p>Weather: {weather}</p>
    </div>
```

## Styling & Animations - WeatherDisplay.css
### Weather Icon Breathing Animation 
The background icon gently expands and contracts:
```
@keyframes breathe {
  0% { background-size: 70px; opacity: 0.9; }
  50% { background-size: 85px; opacity: 1; }
  100% { background-size: 70px; opacity: 0.9; }
}
```

### Card Hover Effect
Cards lift slightly when hovered:
```
.weather-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.2);
}
```

### Fade‑In Animation
Cards fade in smoothly when rendered.
```
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
}

```

## Search Functionality
The search bar filters cities in real time:
```
item.city.toLowerCase().includes(search.toLowerCase())
```
This provides instant feedback and a smooth user experience.

## Weather Icons
Icons are stored in:
```
src/backgrounds/
```
This ensures:
- No import errors
- Fast loading
- Easy path references

## Tab Icon
Tab icon is also changed and named favicon.ico
```
├── public/favicon.ico
```

# How to Run the Project
1. Install dependencies
```
npm install
```

3. Start the development server
```
npm start
```

4. Open in browser
Visit:
```
http://localhost:3000
```

## What I Learned
- React component structure
- Passing props between components
- Managing state with useState
- Filtering data dynamically
- Styling with CSS modules
- Adding animations and transitions
- Organizing a clean project architecture



##  Learning Outcome
Build reusable components in React.
### Scenario
You have joined a new team of developers that are currently working on building a simple weather and temperature app that can help the users to see latest weather updates. 
The requirements of the app will be as following:
- The application should display the current weather and temperature for a specific location.
- The user should be able to search for a location and see the corresponding weather information.
#### Directions
- In order to complete the task, you will have to go through the following list of sub-tasks:
- Download the provided stylesheets and JSON file for this assignment.
- Create an empty React application.
- Create the proper folder structure and components required to build the final list component (i.e. /components/WeatherDisplay).
- Write the components code that will first display a single static item.
- Pass to the Weather App a static list of locations, provided in this assignment, from the root APP component and the component will dynamically loop over this list and display it on the home page.
### Notes
- Please use the stylesheets provided in this assignment for each component.
- During this assignment the app will not be connected to an API for live date updates, and instead there will be a JSON data sample provided in a separate file to use as the data source.
