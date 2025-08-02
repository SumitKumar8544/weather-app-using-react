// src/components/WeatherForm.jsx
import React from 'react';

const WeatherForm = ({ city, setCity, onSubmit }) => (
  <form
    onSubmit={e => {
      e.preventDefault();
      onSubmit();
    }}
    className="weather-form"
  >
    <input
      type="text"
      placeholder="Enter city"
      value={city}
      onChange={e => setCity(e.target.value)}
      className="weather-input"
    />
    <button type="submit" className="weather-button">Get Weather</button>
  </form>
);

export default WeatherForm;
