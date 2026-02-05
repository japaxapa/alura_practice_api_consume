import "./styles.css";

export default function ForecastItem({
  weekday,
  date,
  min,
  max,
  condition,
  description
}) {
  return (
    <div className="forecast-item">
      <p className="forecast-day">
        {weekday} <br /> ({date})
      </p>
      <img
        src={`./icons-weather/${condition}.svg`}
        alt={description}
      />
      <p className="forecast-temp">
        {min}/{max}°
      </p>
    </div>
  );
}
