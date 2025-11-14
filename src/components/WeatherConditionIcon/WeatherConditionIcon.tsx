import type { HTMLAttributes } from "react";
import type { WeatherCondition } from "../../types/weather";
import { getConditionIcon } from "../../utils/getConditionIcon";

type Props = {
  condition: WeatherCondition;
  className?: HTMLAttributes<HTMLImageElement>["className"];
};

export const WeatherConditionIcon = ({ condition, className }: Props) => {
  return (
    <img
      src={getConditionIcon(condition)}
      alt={condition}
      className={className}
    />
  );
};
