import React, { useEffect, useRef, useState } from 'react'
import './Weather.css'  
import search_icon from '../assets/search.png'
import clear_icon from '../assets/clear.png'
import clouds_icon from '../assets/cloud.png'
import drizzle_icon from '../assets/drizzle.png'
import rain_icon from '../assets/rain.png'
import snow_icon from '../assets/snow.png'
import wind_icon from '../assets/wind.png'
import humidity_icon from '../assets/humidity.png'

const Weather = () => {

  const inputRef = useRef();
  const [weatherdata, setWeatherData] = useState(false);
  const [popup, setPopup] = useState({ show: false, message: "" });

  const allIcons = {
    "01d": clear_icon,
    "01n": clear_icon,
    "02d": clouds_icon,
    "02n": clouds_icon,
    "03d": clouds_icon,
    "03n": clouds_icon,
    "04d": drizzle_icon,
    "04n": drizzle_icon,
    "09d": rain_icon,
    "09n": rain_icon,
    "10d": rain_icon,
    "10n": rain_icon,
    "13d": snow_icon,
    "13n": snow_icon,
  }

  const showPopup = (message) => {
    setPopup({ show: true, message });
    setTimeout(() => setPopup({ show: false, message: "" }), 2000);
  };

  const search = async (city) => {
    if (city === "") {
      showPopup("Please enter a city name");
      return;
    }
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;
      const response = await fetch(url);
      const data = await response.json();
      if (!response.ok) {
        showPopup(data.message);
        return;
      }
      const icon = allIcons[data.weather[0].icon] || clear_icon;
      setWeatherData({
        humidity: data.main.humidity,
        wind: data.wind.speed,
        temp: Math.floor(data.main.temp),
        location: data.name + (data.sys && data.sys.country ? ", " + data.sys.country : ""),
        icon: icon
      })
    } catch (error) {
      showPopup("Something went wrong!");
    }
  }

  useEffect(() => {
    search("Delhi");
  }, [])

  return (
    <div className='weather'>
      {popup.show && (
        <div className="popup-message">{popup.message}</div>
      )}
      <div className="search-bar">
        <input
          ref={inputRef} 
          type="text" 
          placeholder='Enter City Name' 
          onKeyDown={e => {
            if (e.key === 'Enter') search(inputRef.current.value);
          }}
        />
        <img src={search_icon} alt="" onClick={() => search(inputRef.current.value)} />
      </div>
      {weatherdata && (
        <>
          <img src={weatherdata.icon} alt="" className='wether-icon' />
          <p className='temperature'>{weatherdata.temp}°C</p>
          <p className='location'>{weatherdata.location}</p>
          <div className="weather-data">
            <div className="col">
              <img src={humidity_icon} alt="" />
              <div>
                <p>{weatherdata.humidity} %</p>
                <span>Humidity</span>
              </div>
            </div>
            <div className="col">
              <img src={wind_icon} alt="" />
              <div>
                <p>{weatherdata.wind} Km/h</p>
                <span>Wind speed</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default Weather
