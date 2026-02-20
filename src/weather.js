import React, { useState, useEffect } from "react";

const API_KEY = "YOUR_REAL_API_KEY_HERE"; // 🔴 Replace this

function Weather() {
  const [cityInput, setCityInput] = useState("");
  const [citiesWeather, setCitiesWeather] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Load saved cities from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("citiesWeather"));
    if (saved) {
      setCitiesWeather(saved);
    }
  }, []);

  // Save cities to localStorage
  useEffect(() => {
    localStorage.setItem("citiesWeather", JSON.stringify(citiesWeather));
  }, [citiesWeather]);

  const addCity = async () => {
    if (!cityInput.trim()) {
      setError("Please enter a city name");
      return;
    }

    // Prevent duplicates
    const exists = citiesWeather.find(
      (city) => city.name.toLowerCase() === cityInput.toLowerCase()
    );

    if (exists) {
      setError("City already added");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityInput}&appid=${API_KEY}&units=metric`
      );

      const data = await response.json();

      // Handle API errors properly
      if (!response.ok) {
        if (response.status === 401) {
          setError("Invalid API Key");
        } else if (response.status === 404) {
          setError("City not found");
        } else {
          setError(data.message || "Something went wrong");
        }
        setLoading(false);
        return;
      }

      setCitiesWeather((prev) => [...prev, data]);
      setCityInput("");

    } catch (err) {
      setError("Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const removeCity = (id) => {
    setCitiesWeather((prev) => prev.filter((city) => city.id !== id));
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      addCity();
    }
  };

  return (
    <div style={styles.container}>
      <h2>🌍 Multiple Cities Weather</h2>

      <div style={styles.searchBox}>
        <input
          type="text"
          placeholder="Enter city name"
          value={cityInput}
          onChange={(e) => setCityInput(e.target.value)}
          onKeyDown={handleKeyPress}
          style={styles.input}
        />
        <button onClick={addCity} style={styles.button}>
          Add City
        </button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div style={styles.grid}>
        {citiesWeather.map((city) => (
          <div key={city.id} style={styles.card}>
            <h3>
              {city.name}, {city.sys.country}
            </h3>

            <img
              src={`https://openweathermap.org/img/wn/${city.weather[0].icon}@2x.png`}
              alt="icon"
            />

            <p>🌡 {city.main.temp}°C</p>
            <p>☁ {city.weather[0].description}</p>
            <p>💧 {city.main.humidity}%</p>
            <p>💨 {city.wind.speed} m/s</p>

            <button
              onClick={() => removeCity(city.id)}
              style={styles.removeBtn}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "40px",
    fontFamily: "Arial",
    padding: "20px"
  },
  searchBox: {
    marginBottom: "20px"
  },
  input: {
    padding: "8px",
    width: "220px",
    marginRight: "10px"
  },
  button: {
    padding: "8px 12px",
    cursor: "pointer"
  },
  grid: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "20px"
  },
  card: {
    width: "220px",
    padding: "15px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  },
  removeBtn: {
    marginTop: "10px",
    padding: "6px 10px",
    backgroundColor: "red",
    color: "white",
    border: "none",
    cursor: "pointer",
    borderRadius: "5px"
  }
};

export default Weather;