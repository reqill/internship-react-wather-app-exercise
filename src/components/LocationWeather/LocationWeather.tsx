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
  console.log({ condition, date, details, location, temperature });

  return (
    <div className="flex flex-col gap-6">
      <LocationMainCard
        location={location}
        date={date}
        temperature={temperature}
        condition={condition}
      />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-4">
        <LocationStatsCard
          label="Feels Like"
          value={`${details.apparentTemperature.toFixed(0)}°`}
        />
        <LocationStatsCard
          label="Humidity"
          value={`${details.humidityPercentage.toFixed(0)}%`}
        />
        <LocationStatsCard
          label="Wind"
          value={`${details.windSpeed.toFixed(0)} km/h`}
        />
        <LocationStatsCard
          label="Precipitation"
          value={`${details.precipitationMm.toFixed(0)} mm`}
        />
      </div>
    </div>
  );
};
