import { useEffect, useState } from "react";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

export default function useLocalWeather(search) {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  async function fetchWeather() {
    try {
      setIsLoading(true);

      const response = await fetch(
        `https://api.hgbrasil.com/weather?format=json-cors&key=${API_KEY}&city_name=${search}`,
      );

      const data = await response.json();
      if (data.results) {
        setWeather(data.results);
        setForecast(data.results.forecast.slice(0, 4));
      }
    } catch (erro) {
      console.error("Erro ao buscar dados da API", erro);
    } finally {
      setIsLoading(false);
    }
  }

  async function fetchByCoordinates(lat, lon) {
    try {
      setIsLoading(true);

      const response = await fetch(
        `https://api.hgbrasil.com/weather?format=json-cors&key=${API_KEY}&lat=${lat}&lon=${lon}`,
      );
      const data = await response.json();
      if (data.results) {
        setWeather(data.results);
        setForecast(data.results.forecast.slice(0, 4));
      } else {
        setError("Não foi possível obter os dados do clima.");
      }
    } catch (err) {
      setError("Erro ao buscar dados do clima." + err);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    if (search) {
      fetchWeather();
    }
  }, [search]);

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          fetchByCoordinates(latitude, longitude);
        },
        (err) => {
          setError("Permissão de localização negada." + err);
          setIsLoading(false);
        },
      );
    } else {
      fetchWeather();
      setError("Geolocalização não suportada pelo navegador.");
      setIsLoading(false);
    }
  }, []);

  return { weather, forecast, loading: isLoading, error };
}
