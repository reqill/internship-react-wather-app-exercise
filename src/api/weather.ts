import { fetchWeatherApi } from "openmeteo";
import type { WeatherForecast } from "../types/weather";
import { processOpenMeteoResponse } from "../utils/weather";

export async function getStructuredWeatherForecast(
  latitude: number,
  longitude: number
): Promise<WeatherForecast> {
  const params = {
    latitude: [latitude],
    longitude: [longitude],
    timezone: "auto",
    forecast_days: 7,
    current: [
      "temperature_2m", // Current temp
      "apparent_temperature", // Feels like temp
      "weather_code", // Condition
      "relative_humidity_2m", // Humidity
      "wind_speed_10m", // Wind speed
      "precipitation", // Precipitation mm
    ],
    daily: [
      "weather_code", // Condition
      "temperature_2m_max", // Day max temp
      "temperature_2m_min", // Night min temp
    ],
    hourly: [
      "temperature_2m", // Hourly temp
      "weather_code", // Hourly condition
    ],
  };

  const url = "https://api.open-meteo.com/v1/forecast";
  // we only ask for one location so we can destructure directly the first index
  const [response] = await fetchWeatherApi(url, params);

  return processOpenMeteoResponse(response);
}
