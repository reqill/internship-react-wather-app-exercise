import type { HourlyForecast } from "../../types/weather";
import { BaseCard } from "../BaseCard";
import dropdownIcon from "../../assets/images/icon-dropdown.svg";
import { HourlyForecastItem } from "./HourlyForecastItem";
import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from "@headlessui/react";
import { useState } from "react";

export type HourlyForecastListProps = {
  hourlyForecast: HourlyForecast[][];
};

const getDayName = (offset: number): string => {
  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const today = new Date().getDay();
  return days[(today + offset) % 7];
};

export const HourlyForecastList = ({
  hourlyForecast,
}: HourlyForecastListProps) => {
  const [selectedDayOffset, setSelectedDayOffset] = useState(0);

  const selectedDayForecasts = hourlyForecast[selectedDayOffset] || [];
  const availableDays = hourlyForecast.slice(0, 7).map((_, index) => ({
    offset: index,
    name: getDayName(index),
  }));

  return (
    <BaseCard className="p-4 rounded-2xl">
      <div className="w-full flex flex-row justify-between items-center">
        <p>Hourly forecast</p>
        <Listbox value={selectedDayOffset} onChange={setSelectedDayOffset}>
          <ListboxButton className="bg-neutral-600 text-neutral-100 font-light px-4 text-sm tracking-wide py-1.5 rounded-md flex gap-2 items-center">
            {getDayName(selectedDayOffset)}
            <img src={dropdownIcon} alt="Dropdown" className="size-3" />
          </ListboxButton>
          <ListboxOptions
            anchor="bottom end"
            className="mt-2 w-40 bg-neutral-700 rounded-lg shadow-lg border border-neutral-600 p-1 focus:outline-none"
          >
            {availableDays.map((day) => (
              <ListboxOption
                key={day.offset}
                value={day.offset}
                className="px-3 py-2 rounded-md text-neutral-100 text-sm cursor-pointer data-focus:bg-neutral-600 transition-colors"
              >
                {day.name}
              </ListboxOption>
            ))}
          </ListboxOptions>
        </Listbox>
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
