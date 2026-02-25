import React, { useEffect, useState } from "react";
import "./App.css";

function Weather() {
  const [weatherData, setWeatherData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);

  const [year, setYear] = useState("");
  const [temperature, setTemperature] = useState("");
  const [humidity, setHumidity] = useState("");

  const API_KEY = "641f07f1df4cac851ff0311af76ca628";

  useEffect(() => {
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=Delhi&appid=${API_KEY}&units=metric`
    )
      .then((res) => res.json())
      .then((data) => {
        if (!data.main) {
          console.log("Invalid API response", data);
          return;
        }

        const formatted = [
          {
            id: 1,
            year: new Date().getFullYear(),
            temperature: data.main.temp,
            humidity: data.main.humidity,
            pressure: data.main.pressure,
            heatIndex: data.main.feels_like,
          },
        ];

        setWeatherData(formatted);
        setFilteredData(formatted);
      })
      .catch((error) => console.log("Error:", error));
  }, []);

  const handleSearch = () => {
    const result = weatherData.filter((item) => {
      return (
        (year === "" || item.year.toString().includes(year)) &&
        (temperature === "" || item.temperature >= Number(temperature)) &&
        (humidity === "" || item.humidity >= Number(humidity))
      );
    });

    setFilteredData(result);
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>Delhi Live Weather</h2>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search Year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />

        <input
          type="number"
          placeholder="Min Temperature"
          value={temperature}
          onChange={(e) => setTemperature(e.target.value)}
          style={{ marginLeft: "10px" }}
        />

        <input
          type="number"
          placeholder="Min Humidity"
          value={humidity}
          onChange={(e) => setHumidity(e.target.value)}
          style={{ marginLeft: "10px" }}
        />

        <button
          onClick={handleSearch}
          style={{ marginLeft: "10px", padding: "5px 10px" }}
        >
          Search
        </button>
      </div>

      <table
        border="1"
        style={{
          margin: "20px auto",
          borderCollapse: "collapse",
          width: "80%",
        }}
      >
        <thead>
          <tr>
            <th>Year</th>
            <th>Temperature (°C)</th>
            <th>Humidity (%)</th>
            <th>Pressure (hPa)</th>
            <th>Heat Index</th>
          </tr>
        </thead>

        <tbody>
          {filteredData.map((item) => (
            <tr key={item.id}>
              <td>{item.year}</td>
              <td style={{ color: item.temperature > 35 ? "red" : "black" }}>
                {item.temperature}
              </td>
              <td>{item.humidity}</td>
              <td>{item.pressure}</td>
              <td>{item.heatIndex}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Weather;