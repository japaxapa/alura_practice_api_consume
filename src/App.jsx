import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import "./App.css";
import ForecastList from "./components/ForecastList";
import Loading from "./components/Loading";
import { useState } from "react";
import useLocalWeather from "./hooks/useLocalWeather";

function App() {
  const [search, setSearch] = useState("");

  const { weather, forecast, loading, error } = useLocalWeather(search);

  const handleSubmit = (searchTerm) => {
    setSearch(searchTerm);
  };

  return (
    <div className="app-container">
      <SearchBar handleSubmit={handleSubmit} />
      {loading ? (
        <Loading />
      ) : weather ? (
        <>
          <h1>{weather.city}</h1>
          <span>
            Nascer do Sol: {weather.sunrise} | Por do Sol: {weather.sunset}
          </span>
          <WeatherCard weather={weather} />
          <ForecastList forecasts={forecast} />
        </>
      ) : (
        <p>Digite uma cidade para buscar o clima.</p>
      )}
    </div>
  );
}

export default App;
