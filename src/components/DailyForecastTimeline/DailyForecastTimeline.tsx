import type { DailyForecast } from "../../types/weather";
import { DailyForecastItem } from "./DailyForecastItem";

export type DailyForecastTimelineProps = {
  dailyForecast: DailyForecast[];
};

export const DailyForecastTimeline = ({
  dailyForecast,
}: DailyForecastTimelineProps) => {
  return (
    <div>
      <p className="mt-4 mb-3">Daily forecast</p>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(5rem,1fr))] gap-4">
        {dailyForecast.map(({ condition, day, highTemp, lowTemp }) => (
          <DailyForecastItem
            key={day}
            condition={condition}
            day={day}
            highTemp={highTemp}
            lowTemp={lowTemp}
          />
        ))}
      </div>
    </div>
  );
};
