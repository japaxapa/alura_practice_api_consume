import ForecastItem from "../ForecastItem";
import "./styles.css";

export default function ForecastList({ forecasts }) {
  return (
    <div className="forecast-list">
      {forecasts.map((forecast, index) => (
        <ForecastItem
          key={index}
          {...forecast}
        />
      ))}
    </div>
  );
}
