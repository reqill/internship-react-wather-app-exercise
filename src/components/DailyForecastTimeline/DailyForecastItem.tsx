import { useUnitValue } from "../../hooks/useUnitValue";
import type { WeatherCondition } from "../../types/weather";
import { BaseCard } from "../BaseCard";
import { WeatherConditionIcon } from "../WeatherConditionIcon";

export type DailyForecastItemProps = {
  day: string;
  highTemp: number;
  lowTemp: number;
  condition: WeatherCondition;
};

export const DailyForecastItem = ({
  day,
  highTemp,
  lowTemp,
  condition,
}: DailyForecastItemProps) => {
  const lowTempValue = useUnitValue(lowTemp, "metric", "temperature");
  const highTempValue = useUnitValue(highTemp, "metric", "temperature");

  return (
    <BaseCard className="py-2.5 px-2 rounded-md flex flex-col items-center">
      <div className="mb-2 font-normal text-sm">{day}</div>
      <WeatherConditionIcon condition={condition} className="size-12 mb-1.5" />
      <div className="text-sm flex flex-row justify-between w-full">
        <span className="font-regular text-xs">
          {highTempValue.toFixed(0)}°
        </span>
        <span className="font-regular text-neutral-300 text-xs">
          {lowTempValue.toFixed(0)}°
        </span>
      </div>
    </BaseCard>
  );
};
