import axios from "axios";
import { useEffect, useState } from "react";

const API_KEY = "9e3e563a894dd09a713ffdea02682ac2";
const cities = ["Kathmandu", "Pokhara", "Butwal", "Biratnagar", "Hetauda"];

function Home() {
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState("Kathmandu");
  const [unit, setUnit] = useState("metric");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [nepalTime, setNepalTime] = useState(new Date());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNepalTime(new Date());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchWeather() {
      try {
        const response = await axios.get(
          "https://api.openweathermap.org/data/2.5/weather",
          {
            params: { q: city, appid: API_KEY, units: unit },
            signal: controller.signal,
          },
        );
        setWeather(response.data);
      } catch (requestError) {
        if (!axios.isCancel(requestError)) {
          setError("Unable to load weather data. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchWeather();
    return () => controller.abort();
  }, [city, unit]);

  const temperatureUnit = unit === "metric" ? "C" : "F";
  const windSpeedUnit = unit === "metric" ? "m/s" : "mph";
  const weatherCondition = weather?.weather?.[0]?.main?.toLowerCase() || "";
  const weatherIcon = weatherCondition.includes("cloud")
    ? "☁️"
    : weatherCondition.includes("rain")
      ? "🌧️"
      : weatherCondition.includes("snow")
        ? "❄️"
        : weatherCondition.includes("thunder")
          ? "⛈️"
          : "☀️";
  const nepalDate = new Intl.DateTimeFormat("en-NP", {
    timeZone: "Asia/Kathmandu",
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(nepalTime);
  const nepalClock = new Intl.DateTimeFormat("en-NP", {
    timeZone: "Asia/Kathmandu",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(nepalTime);

  function changeCity(event) {
    setLoading(true);
    setError("");
    setCity(event.target.value);
  }

  function changeUnit(event) {
    setLoading(true);
    setError("");
    setUnit(event.target.checked ? "imperial" : "metric");
  }

  return (
    <main className="weather-page">
      <section className="weather-card" aria-live="polite">
        <div className="weather-header">
          <div>
            <p className="weather-eyebrow">Current weather</p>
            <h1>Weather App</h1>
          </div>

          <label className="city-control" htmlFor="city">
            <span>City</span>
            <select
              id="city"
              value={city}
              onChange={changeCity}
            >
              {cities.map((cityName) => (
                <option key={cityName} value={cityName}>
                  {cityName}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="nepal-time" aria-label={`Nepal time: ${nepalClock}`}>
          <div>
            <span className="nepal-time__label">Nepal Time</span>
            <strong>{nepalClock}</strong>
          </div>
          <time>{nepalDate}</time>
        </div>

        <div className="unit-toggle">
          <span className={unit === "metric" ? "unit-active" : ""}>Celsius</span>
          <label className="switch" aria-label="Switch temperature unit">
            <input
              type="checkbox"
              role="switch"
              checked={unit === "imperial"}
              onChange={changeUnit}
            />
            <span className="slider" aria-hidden="true" />
          </label>
          <span className={unit === "imperial" ? "unit-active" : ""}>
            Fahrenheit
          </span>
        </div>

        {loading && <p className="weather-status">Loading weather...</p>}
        {error && <p className="weather-status weather-status--error">{error}</p>}

        {!loading && !error && weather && (
          <>
            <div className="weather-summary">
              <div className="weather-summary__main">
                <span className="weather-icon" aria-hidden="true">
                  {weatherIcon}
                </span>
                <div>
                  <p className="weather-location">{weather.name}</p>
                  <p className="weather-description">
                    {weather.weather?.[0]?.description}
                  </p>
                </div>
              </div>
              <p className="weather-temperature">
                {Math.round(weather.main.temp)}°
                <span>{temperatureUnit}</span>
              </p>
            </div>

            <dl className="weather-details">
              <div>
                <dt>Feels like</dt>
                <dd>{Math.round(weather.main.feels_like)}°{temperatureUnit}</dd>
              </div>
              <div>
                <dt>Humidity</dt>
                <dd>{weather.main.humidity}%</dd>
              </div>
              <div>
                <dt>Wind</dt>
                <dd>{Math.round(weather.wind.speed)} {windSpeedUnit}</dd>
              </div>
              <div>
                <dt>Coordinates</dt>
                <dd>{weather.coord.lat.toFixed(2)}, {weather.coord.lon.toFixed(2)}</dd>
              </div>
            </dl>
          </>
        )}
      </section>
    </main>
  );
}

export default Home;