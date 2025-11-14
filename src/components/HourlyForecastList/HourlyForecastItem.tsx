import type { WeatherCondition } from "../../types/weather";
import { BaseCard } from "../BaseCard";
import { WeatherConditionIcon } from "../WeatherConditionIcon";

export type HourlyForecastItemProps = {
  condition: WeatherCondition;
  time: string;
  temperature: number;
};

export const HourlyForecastItem = ({
  condition,
  time,
  temperature,
}: HourlyForecastItemProps) => {
  return (
    <BaseCard className="flex flex-row justify-between items-center py-1.5 px-2.5 rounded-md">
      <WeatherConditionIcon condition={condition} className="size-8" />
      <p className="mr-auto ml-2 font-normal">{time}</p>
      <p className="text-sm mr-1 text-neutral-200 font-normal">
        {temperature.toFixed(0)}°C
      </p>
    </BaseCard>
  );
};
