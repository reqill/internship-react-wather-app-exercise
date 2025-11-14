import type { HourlyForecast } from "../../types/weather";
import { BaseCard } from "../BaseCard";
import dropdownIcon from "../../assets/images/icon-dropdown.svg";
import { HourlyForecastItem } from "./HourlyForecastItem";

export type HourlyForecastListProps = {
  hourlyForecast: HourlyForecast[][];
};

export const HourlyForecastList = ({
  hourlyForecast,
}: HourlyForecastListProps) => {
  const selectedDayForecasts = hourlyForecast[0] || [];

  return (
    <BaseCard className="p-4 rounded-2xl">
      <div className="w-full flex flex-row justify-between items-center">
        <p>Hourly forecast</p>
        <button className="bg-neutral-600 text-neutral-100 font-light px-4 text-sm tracking-wide py-1.5 rounded-md flex gap-2">
          Tuesday
          <img src={dropdownIcon} alt="Dropdown" className="size-3 my-auto" />
        </button>
      </div>
      <div className="flex flex-col gap-3 mt-3 overflow-y-auto max-h-121 -mr-3">
        {selectedDayForecasts.map((forecast) => (
          <HourlyForecastItem
            key={forecast.time}
            condition={forecast.condition}
            time={forecast.time}
            temperature={forecast.temperature}
          />
        ))}
      </div>
    </BaseCard>
  );
};
