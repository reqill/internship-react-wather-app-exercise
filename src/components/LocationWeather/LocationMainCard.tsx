import type { WeatherCondition } from "../../types/weather";
import { WeatherConditionIcon } from "../WeatherConditionIcon";

export type LocationMainCardProps = {
  location: string;
  date: string;
  temperature: number;
  condition: WeatherCondition;
};

export const LocationMainCard = ({
  location,
  date,
  temperature,
  condition,
}: LocationMainCardProps) => {
  return (
    <div className="bg-[url('/bg-today-small.svg')] md:bg-[url('/bg-today-large.svg')] bg-cover bg-center rounded-2xl p-6 flex-col flex md:flex-row justify-center md:justify-between items-center h-64">
      <div className="flex flex-col gap-1.5">
        <p className="text-2xl font-semibold text-center md:text-left">
          {location}
        </p>
        <p className="text-neutral-200 text-center md:text-left">{date}</p>
      </div>
      <div className="flex flex-row items-center gap-2 md:gap-6">
        <WeatherConditionIcon condition={condition} className="size-24" />
        <p className="italic text-[5rem] tracking-wide">
          {temperature.toFixed(0)}°
        </p>
      </div>
    </div>
  );
};
