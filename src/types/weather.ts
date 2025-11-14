export type DailyForecast = {
  day: string;
  highTemp: number; // idk maybe its day and night temps instead of high and low
  lowTemp: number;
  condition: WeatherCondition;
};

export type HourlyForecast = {
  time: string;
  temperature: number;
  condition: WeatherCondition;
};

export type CurrentWeather = {
  date: string;
  condition: WeatherCondition;
  temperature: number;
  details: {
    humidityPercentage: number;
    windSpeed: number;
    apparentTemperature: number;
    precipitationMm: number;
  };
};

export type WeatherForecast = {
  current: CurrentWeather;
  dailyForecast: DailyForecast[];
  hourlyForecasts: HourlyForecast[][];
};

export type WeatherCondition =
  | "sunny"
  | "storm"
  | "snow"
  | "rain"
  | "partly-cloudy"
  | "overcast"
  | "fog"
  | "drizzle";
