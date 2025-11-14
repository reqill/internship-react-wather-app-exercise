import type {
  CurrentWeather,
  DailyForecast,
  HourlyForecast,
  WeatherCondition,
  WeatherForecast,
} from "../types/weather";
import type { WeatherApiResponse } from "@openmeteo/sdk/weather-api-response";

const getWeatherCondition = (wmoCode: number): WeatherCondition => {
  // https://open-meteo.com/en/docs#weather_variable_documentation
  if (wmoCode === 0 || wmoCode === 1) return "sunny";
  if (wmoCode === 2) return "partly-cloudy";
  if (wmoCode === 3) return "overcast";
  if (wmoCode === 45 || wmoCode === 48) return "fog";
  if (wmoCode >= 51 && wmoCode <= 55) return "drizzle";
  if (wmoCode === 56 || wmoCode === 57) return "drizzle";
  if (wmoCode >= 61 && wmoCode <= 65) return "rain";
  if (wmoCode === 66 || wmoCode === 67) return "rain";
  if (wmoCode >= 71 && wmoCode <= 75) return "snow";
  if (wmoCode === 77) return "snow";
  if (wmoCode >= 80 && wmoCode <= 82) return "rain";
  if (wmoCode === 85 || wmoCode === 86) return "snow";
  if (wmoCode >= 95) return "storm";

  return "overcast";
};

export const processOpenMeteoResponse = (
  response: WeatherApiResponse
): WeatherForecast => {
  const range = (start: number, stop: number, step: number) =>
    Array.from({ length: (stop - start) / step }, (_, i) => start + i * step);

  const utcOffsetSeconds = response.utcOffsetSeconds();

  const current = response.current();
  const hourly = response.hourly();
  const daily = response.daily();

  if (!current || !hourly || !daily) {
    throw new Error("Incomplete weather data received from API");
  }

  const currentData: CurrentWeather = {
    date: new Date().toLocaleDateString("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
    temperature: current.variables(0)!.value(), // temperature_2m (0)
    condition: getWeatherCondition(current.variables(2)!.value()), // weather_code (2)
    details: {
      apparentTemperature: current.variables(1)!.value(), // apparent_temperature (1)
      humidityPercentage: current.variables(3)!.value(), // relative_humidity_2m (3)
      windSpeed: current.variables(4)!.value(), // wind_speed_10m (4)
      precipitationMm: current.variables(5)!.value(), // precipitation (5)
    },
  };

  const dailyTimes = range(
    Number(daily.time()),
    Number(daily.timeEnd()),
    daily.interval()
  ).map((t) => new Date((t + utcOffsetSeconds) * 1000));

  const dailyForecast: DailyForecast[] = dailyTimes
    .slice(0, 7)
    .map((date, i) => ({
      day: date.toLocaleDateString("en-US", { weekday: "short" }),
      condition: getWeatherCondition(
        daily.variables(0)?.valuesArray()?.[i] || 3
      ), // weather_code (0)
      highTemp: daily.variables(1)?.valuesArray()?.[i] || 999, // temperature_2m_max (1)
      lowTemp: daily.variables(2)?.valuesArray()?.[i] || -999, // temperature_2m_min (2)
    }));

  const hourlyTimes = range(
    Number(hourly.time()),
    Number(hourly.timeEnd()),
    hourly.interval()
  ).map((t) => new Date((t + utcOffsetSeconds) * 1000));

  const totalHourlyRecords = hourly.variables(0)?.valuesArray()?.length || 0;
  const maxHourlyToTake = Math.min(totalHourlyRecords, 7 * 24);

  // Build flat hourly entries first (limited to 7*24 or available records)
  const flatHourly: { dateKey: string; entry: HourlyForecast }[] = hourlyTimes
    .slice(0, maxHourlyToTake)
    .map((date, i) => {
      const pad = (n: number) => String(n).padStart(2, "0");
      const dateKey = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
        date.getDate()
      )}`;

      return {
        dateKey,
        entry: {
          time: date.toLocaleTimeString("en-US", {
            hour: "2-digit",
            hour12: true,
          }),
          temperature: hourly.variables(0)!.valuesArray()?.[i] || 999, // temperature_2m (0)
          condition: getWeatherCondition(
            hourly.variables(1)!.valuesArray()?.[i] || 3
          ), // weather_code (1)
        },
      };
    });

  // Build ordered keys for the days we care about (same slice used for dailyForecast)
  const dayKeys = dailyTimes.slice(0, 7).map((d) => {
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  });

  // Group hourly entries into lists per day, preserving day order
  const hourlyForecasts: HourlyForecast[][] = dayKeys.map((k) =>
    flatHourly.filter((h) => h.dateKey === k).map((h) => h.entry)
  );

  return {
    current: currentData,
    dailyForecast: dailyForecast,
    hourlyForecasts: hourlyForecasts,
  };
};
