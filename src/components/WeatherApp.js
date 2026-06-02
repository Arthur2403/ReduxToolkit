import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchWeather } from '../store/weatherSlice';

const WeatherApp = () => {
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('');
  
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state) => state.weather);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!city.trim()) return;
    dispatch(fetchWeather({ city, country }));
  };

  const formatTime = (unixTimestamp) => {
    const date = new Date(unixTimestamp * 1000);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };


  const renderSunMoonInfo = () => {
    if (!data) return null;

    const currentTime = Math.floor(Date.now() / 1000);
    const { sunrise, sunset } = data.sys;

    if (currentTime >= sunrise && currentTime < sunset) {
      return (
        <div>
          <span>☀️ <b>Час сходу:</b> {formatTime(sunrise)}</span>
        </div>
      );
    } 
    else {
      return (
        <div>
          <span>🌙 <b>Час заходу:</b> {formatTime(sunset)}</span>
        </div>
      );
    }
  };

  return (
    <div>
      <h2>Погода з Redux Toolkit</h2>
      
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Введіть місто (напр. Kyiv)*"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Код країни (напр. UA, не обов'язково)"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
        />
        <button type="submit">
          {loading ? 'Завантаження...' : 'Отримати погоду'}
        </button>
      </form>

      {error && <p>Помилка: {error}</p>}

      {data && (
        <div>
          <h3>{data.name}, {data.sys.country}</h3>
          <h1>°C</h1>
          <p>{data.weather[0].description}</p>
          
          <img 
            src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`} 
            alt="weather icon" 
          />

          <hr/>
          
          {renderSunMoonInfo()}
        </div>
      )}
    </div>
  );
};

export default WeatherApp;