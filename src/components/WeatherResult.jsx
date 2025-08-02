// src/components/WeatherResult.jsx
import React from 'react';

const WeatherResult = ({ weather }) => {
  if (!weather) return null;
  return (
    <div className="result">
      <h2>{weather.name}</h2>
      <p>{weather.weather[0].description}</p>
      <p>🌡️ {weather.main.temp} °C</p>
      <img
        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
        alt="icon"
      />
    </div>
  );
};

export default WeatherResult;
