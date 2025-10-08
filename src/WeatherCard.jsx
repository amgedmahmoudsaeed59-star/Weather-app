import React from "react";
import { weatherCodeToEmoji, weatherCodeToText } from "./weatherCodes";

export default function WeatherCard({ weather }) {
  const { temperature, windspeed, winddirection, weathercode, time } = weather;
  const emoji = weatherCodeToEmoji(weathercode);
  const text = weatherCodeToText(weathercode);

  return (
    <div className="card">
      <div className="icon">{emoji}</div>
      <div className="info">
        <div className="temp">{Math.round(temperature)}°C</div>
        <div className="desc">{text}</div>
        <div className="meta">
          Wind: {Math.round(windspeed)} km/h • Dir {Math.round(winddirection)}°
        </div>
        <div className="meta small">Observed: {new Date(time).toLocaleString()}</div>
      </div>
    </div>
  );
}
