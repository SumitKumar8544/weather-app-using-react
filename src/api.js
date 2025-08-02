// src/api.js
export const fetchWeatherData = async (city, apiKey) => {
  if (!city) return null;
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  const res = await fetch(url);
  return res.json();
};
