import type {
  DailyForecast,
  HourlyForecast,
  WeatherCondition,
  WeatherForecast,
} from "../types/weather";

const conditions: WeatherCondition[] = [
  "sunny",
  "storm",
  "snow",
  "rain",
  "partly-cloudy",
  "overcast",
  "fog",
  "drizzle",
];

const generateMockHourlyForecasts = (
  startDateTime: Date,
  forecastDays = 7
): HourlyForecast[][] => {
  const hourlyForecasts: HourlyForecast[][] = [];

  for (let day = 0; day < forecastDays; day++) {
    const dailyForecasts: HourlyForecast[] = [];
    for (let hour = 0; hour < 24; hour++) {
      const currentHour = day * 24 + hour;
      const forecastDateTime = new Date(startDateTime);
      forecastDateTime.setHours(forecastDateTime.getHours() + currentHour);

      dailyForecasts.push({
        time: forecastDateTime.toLocaleTimeString("en-US", {
          hour: "2-digit",
          hour12: true,
        }),
        temperature: Math.floor(Math.random() * 15) + 10,
        condition: conditions[Math.floor(Math.random() * conditions.length)],
      });
    }
    hourlyForecasts.push(dailyForecasts);
  }
  return hourlyForecasts;
};

const generateMockDailyForecast = (startDate: Date, forecastDays = 7) => {
  const dailyForecast: DailyForecast[] = [];

  for (let day = 0; day < forecastDays; day++) {
    const forecastDate = new Date(startDate);
    forecastDate.setDate(forecastDate.getDate() + day);

    dailyForecast.push({
      day: forecastDate.toLocaleDateString("en-US", { weekday: "short" }),
      highTemp: Math.floor(Math.random() * 10) + 20,
      lowTemp: Math.floor(Math.random() * 10) + 10,
      condition: conditions[
        Math.floor(Math.random() * conditions.length)
      ] as WeatherCondition,
    });
  }
  return dailyForecast;
};

const generateMockForecast = (): WeatherForecast => {
  const startDateTime = new Date();
  return {
    current: {
      date: startDateTime.toDateString(),
      temperature: Math.floor(Math.random() * 15) + 10,
      condition: "sunny",
      details: {
        apparentTemperature: Math.floor(Math.random() * 15) + 10,
        humidityPercentage: Math.random(),
        windSpeed: Math.floor(Math.random() * 20) + 5,
        precipitationMm: Math.floor(Math.random() * 5),
      },
    },
    hourlyForecasts: generateMockHourlyForecasts(startDateTime),
    dailyForecast: generateMockDailyForecast(startDateTime),
  };
};

export const mockForecast = generateMockForecast();
