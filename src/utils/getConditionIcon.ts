import type { WeatherCondition } from "../types/weather";
import sunnyIcon from "../assets/images/icon-sunny.webp";
import iconStorm from "../assets/images/icon-storm.webp";
import iconSnow from "../assets/images/icon-snow.webp";
import iconRain from "../assets/images/icon-rain.webp";
import iconPartlyCloudy from "../assets/images/icon-partly-cloudy.webp";
import iconOvercast from "../assets/images/icon-overcast.webp";
import iconFog from "../assets/images/icon-fog.webp";
import iconDrizzle from "../assets/images/icon-drizzle.webp";

export const getConditionIcon = (condition: WeatherCondition) => {
  switch (condition) {
    case "sunny":
      return sunnyIcon;
    case "storm":
      return iconStorm;
    case "snow":
      return iconSnow;
    case "rain":
      return iconRain;
    case "partly-cloudy":
      return iconPartlyCloudy;
    case "overcast":
      return iconOvercast;
    case "fog":
      return iconFog;
    case "drizzle":
      return iconDrizzle;
    default:
      const unhandledCondition: never = condition;
      throw new Error(`Unhandled weather condition: ${unhandledCondition}`);
  }
};
