import React, { useEffect, useState } from "react";
import "./Weather.css";
import weatherData from "./WeatherData.json";

function Weather() {
  const [weatherList, setWeatherList] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    try {
      setWeatherList(weatherData);
      setFiltered(weatherData);
      setLoading(false);
    } catch (err) {
      setError("Failed to load data");
      setLoading(false);
    }
  }, []);


  useEffect(() => {
    const result = weatherList.filter((item) =>
      item.year.toString().includes(search)
    );
    setFiltered(result);
  }, [search, weatherList]);

  // Delete row
  function deleteYear(id) {
    const updated = weatherList.filter((item) => item.id !== id);
    setWeatherList(updated);
  }

  // Sort function
  function sortBy(key) {
    const sorted = [...filtered].sort((a, b) => {
      if (typeof a[key] === "string") {
        return a[key].localeCompare(b[key]);
      }
      return a[key] - b[key];
    });
    setFiltered(sorted);
  }

  if (loading) return <h3>Loading...</h3>;
  if (error) return <h3>{error}</h3>;

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>Weather Dashboard (Local JSON Data)</h2>

      <input
        placeholder="Search by year..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "5px", marginRight: "10px" }}
      />

      <button onClick={() => sortBy("temperature")}>
        Sort by Temp
      </button>

      <button
        onClick={() => sortBy("year")}
        style={{ marginLeft: "10px" }}
      >
        Sort by Year
      </button>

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
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((item) => (
            <tr key={item.id}>
              <td>{item.year}</td>
              <td>{item.temperature}</td>
              <td>{item.humidity}</td>
              <td>{item.pressure}</td>
              <td>{item.heatIndex}</td>
              <td>
                <button onClick={() => deleteYear(item.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Weather;