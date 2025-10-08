import React, { useEffect, useState } from "react";
import WeatherCard from "./WeatherCard";
import SearchBox from "./SearchBox";
import "./App.css"


const GEO_API = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_API = "https://api.open-meteo.com/v1/forecast";

export default function App() {
  const [coords, setCoords] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!("geolocation" in navigator)) return;
    navigator.geolocation.getCurrentPosition(
      pos => {
        const { latitude, longitude } = pos.coords;
        setCoords({ latitude, longitude, name: "Current location" });
      },
      () => {},
      { timeout: 8000 }
    );
  }, []);

  useEffect(() => {
    if (!coords) return;
    setError("");
    setLoading(true);
    const { latitude, longitude } = coords;
    const url = `${WEATHER_API}?latitude=${latitude}&longitude=${longitude}&current_weather=true&timezone=auto`;
    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error("Weather request failed");
        return res.json();
      })
      .then(json => {
        if (!json.current_weather) throw new Error("No current weather returned");
        setWeather({
          temperature: json.current_weather.temperature,
          windspeed: json.current_weather.windspeed,
          winddirection: json.current_weather.winddirection,
          weathercode: json.current_weather.weathercode,
          time: json.current_weather.time
        });
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [coords]);

  async function handleSearch(query) {
    if (!query || !query.trim()) return;
    setError("");
    setLoading(true);
    try {
      const url = `${GEO_API}?name=${encodeURIComponent(query)}&count=5&language=en&format=json`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Geocoding request failed");
      const data = await res.json();
      if (!data.results || data.results.length === 0) {
        setError("No locations found");
        setLoading(false);
        return;
      }
      const top = data.results[0];
      setCoords({
        latitude: top.latitude,
        longitude: top.longitude,
        name: `${top.name}${top.country ? ", " + top.country : ""}`
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <header>
        <h1>Live Weather</h1>
        <p className="sub">Powered by Open-Meteo</p>
      </header>

      <main>
        <SearchBox onSearch={handleSearch} />
        {error && <div className="error">{error}</div>}
        {loading && <div className="loading">Loading...</div>}
        {coords && <div className="location">Showing: <strong>{coords.name}</strong></div>}
        {weather ? (
          <WeatherCard weather={weather} />
        ) : (
          !loading && <div className="hint">Allow location or search a city to see the weather.</div>
        )}
      </main>
    </div>
  );
}
