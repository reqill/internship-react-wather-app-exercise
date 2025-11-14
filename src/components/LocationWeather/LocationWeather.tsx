import { useUnitContext } from "../../context/UnitProvider";
import { useUnitValue } from "../../hooks/useUnitValue";
import type { CurrentWeather } from "../../types/weather";
import { LocationMainCard } from "./LocationMainCard";
import { LocationStatsCard } from "./LocationStatsCard";

export type LocationWeatherProps = {
  location: string;
  currentForecast: CurrentWeather;
};

export const LocationWeather = ({
  location,
  currentForecast: { condition, date, details, temperature },
}: LocationWeatherProps) => {
  const { speedUnit, distanceUnit } = useUnitContext();
  const temp = useUnitValue(temperature, "metric", "temperature");
  const apparentTemp = useUnitValue(
    details.apparentTemperature,
    "metric",
    "temperature"
  );
  const windSpeed = useUnitValue(details.windSpeed, "metric", "speed");
  const precipitationMm = useUnitValue(
    details.precipitationMm,
    "metric",
    "distance"
  );

  return (
    <div className="flex flex-col gap-6">
      <LocationMainCard
        location={location}
        date={date}
        temperature={temp}
        condition={condition}
      />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-4">
        <LocationStatsCard
          label="Feels Like"
          value={`${apparentTemp.toFixed(0)}°`}
        />
        <LocationStatsCard
          label="Humidity"
          value={`${details.humidityPercentage.toFixed(0)}%`}
        />
        <LocationStatsCard
          label="Wind"
          value={`${windSpeed.toFixed(0)} ${
            speedUnit === "metric" ? "km/h" : "mph"
          }`}
        />
        <LocationStatsCard
          label="Precipitation"
          value={`${precipitationMm.toFixed(0)} ${
            distanceUnit === "metric" ? "mm" : "in"
          }`}
        />
      </div>
    </div>
  );
};
