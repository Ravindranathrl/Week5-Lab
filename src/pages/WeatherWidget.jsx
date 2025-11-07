import { useState, useEffect } from 'react';
import './LabPage.css';

function WeatherWidget() {
  const [city, setCity] = useState('');
  const [defaultCities] = useState([
    { name: 'San Francisco', temp: 18, humidity: 65, windSpeed: 15, condition: 'Partly Cloudy', emoji: '⛅' },
    { name: 'New York', temp: 22, humidity: 55, windSpeed: 12, condition: 'Sunny', emoji: '☀️' },
    { name: 'Chicago', temp: 15, humidity: 70, windSpeed: 18, condition: 'Cloudy', emoji: '☁️' },
    { name: 'London', temp: 12, humidity: 80, windSpeed: 10, condition: 'Rainy', emoji: '🌧️' },
    { name: 'Chennai', temp: 32, humidity: 75, windSpeed: 8, condition: 'Hot & Humid', emoji: '🌡️' },
  ]);
  const [searchedWeather, setSearchedWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeather = async () => {
    if (!city.trim()) {
      setError('Please enter a city name');
      return;
    }

    setLoading(true);
    setError(null);
    setSearchedWeather(null);

    try {
      // Simulate API call with delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock weather data for searched city
      const mockData = {
        name: city,
        temp: Math.floor(Math.random() * 30) + 10,
        humidity: Math.floor(Math.random() * 50) + 30,
        windSpeed: Math.floor(Math.random() * 20) + 5,
        condition: ['Sunny', 'Cloudy', 'Rainy', 'Partly Cloudy'][Math.floor(Math.random() * 4)],
        emoji: ['☀️', '☁️', '🌧️', '⛅'][Math.floor(Math.random() * 4)],
      };
      
      setSearchedWeather(mockData);
      setCity('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="lab-page">
      <div className="lab-header">
        <h1>Capstone Lab 1: Weather Widget</h1>
        <p>Fetch and display weather data with loading states</p>
      </div>

      <div className="lab-content">
        <div className="instructions">
          <h2>Requirements</h2>
          <ul>
            <li>Fetch weather data from API</li>
            <li>Display temperature, humidity, wind speed</li>
            <li>Use card UI for display</li>
            <li>Add loading spinner</li>
            <li><strong>Stretch:</strong> Offline fallback, cache results</li>
          </ul>
          <div className="note">
            <strong>Note:</strong> Get a free API key from OpenWeatherMap or WeatherAPI.com to use real data
          </div>
        </div>

        <div className="lab-demo">
          <h2>Default Cities</h2>
          <div className="weather-grid">
            {defaultCities.map((weather, index) => (
              <div key={index} className="weather-card-compact">
                <div className="weather-emoji">{weather.emoji}</div>
                <h4>{weather.name}</h4>
                <div className="weather-temp">{weather.temp}°C</div>
                <div className="weather-details-compact">
                  <span>💧 {weather.humidity}%</span>
                  <span>💨 {weather.windSpeed} km/h</span>
                </div>
                <div className="weather-condition">{weather.condition}</div>
              </div>
            ))}
          </div>

          <h2 style={{ marginTop: '3rem' }}>Search for a City</h2>
          <div className="search-box">
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && fetchWeather()}
              placeholder="Enter city name"
              className="search-input"
            />
            <button 
              onClick={fetchWeather} 
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Searching...' : 'Get Weather'}
            </button>
          </div>

          {loading && (
            <div className="spinner-container">
              <div className="spinner"></div>
              <p>Fetching weather data...</p>
            </div>
          )}

          {error && !loading && (
            <div className="error-card">
              <h3>⚠️ Error</h3>
              <p>{error}</p>
            </div>
          )}

          {searchedWeather && !loading && !error && (
            <div className="weather-card">
              <h3>{searchedWeather.emoji} {searchedWeather.name}</h3>
              <div className="weather-info">
                <div className="weather-item">
                  <span className="label">Temperature</span>
                  <span className="value">{searchedWeather.temp}°C</span>
                </div>
                <div className="weather-item">
                  <span className="label">Humidity</span>
                  <span className="value">{searchedWeather.humidity}%</span>
                </div>
                <div className="weather-item">
                  <span className="label">Wind Speed</span>
                  <span className="value">{searchedWeather.windSpeed} km/h</span>
                </div>
                <div className="weather-item">
                  <span className="label">Condition</span>
                  <span className="value">{searchedWeather.condition}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="code-section">
          <h3>API Example (OpenWeatherMap)</h3>
          <pre>
{`const API_KEY = 'your_api_key_here';
const city = 'London';
const url = \`https://api.openweathermap.org/data/2.5/weather?q=\${city}&appid=\${API_KEY}&units=metric\`;

const response = await fetch(url);
const data = await response.json();

console.log({
  temperature: data.main.temp,
  humidity: data.main.humidity,
  windSpeed: data.wind.speed
});`}
          </pre>
        </div>
      </div>
    </div>
  );
}

export default WeatherWidget;
