import React, { useState } from 'react';
import WeatherForm from './components/WeatherForm';
import WeatherResult from './components/WeatherResult';
import { fetchWeatherData } from './api';

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');

  const fetchWeather = async () => {
    const API_KEY = import.meta.env.VITE_WEATHER_API_KEY || process.env.REACT_APP_WEATHER_API_KEY;
    try {
      const data = await fetchWeatherData(city, API_KEY);
      if (!data || data.cod !== 200) {
        setError(data?.message || 'City not found.');
        setWeather(null);
      } else {
        setWeather(data);
        setError('');
      }
    } catch (err) {
      setError('Failed to fetch weather.');
      setWeather(null);
    }
  };

  return (
    <div className="container">
      <h1>🌤️ Weather App</h1>
      <WeatherForm city={city} setCity={setCity} onSubmit={fetchWeather} />
      {error && <p className="error-message">{error}</p>}
      <WeatherResult weather={weather} />
    </div>
  );
}

export default App;
