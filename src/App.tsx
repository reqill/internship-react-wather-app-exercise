import { useEffect, useState } from "react";
import { DailyForecastTimeline } from "./components/DailyForecastTimeline";
import { HourlyForecastList } from "./components/HourlyForecastList";
import { LocationWeather } from "./components/LocationWeather";
import { SearchBar } from "./components/SearchBar";
import { TopBar } from "./components/TopBar";
import type { WeatherForecast } from "./types/weather";
import { getStructuredWeatherForecast } from "./api/weather";
import type { CityLocation } from "./types/city";

function App() {
  const [data, setData] = useState<WeatherForecast | null>(null);
  const [location, setLocation] = useState<CityLocation | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const fetchData = async () => {
      if (!location) {
        return;
      }
      setLoading(true);
      const weatherData = await getStructuredWeatherForecast(
        location.latitude,
        location.longitude
      );
      setData(weatherData);
      setLoading(false);
    };

    fetchData();
  }, [location]);

  return (
    <main className="flex flex-col gap-8 px-4 py-6 mx-auto max-w-5xl">
      <TopBar />

      <h1 className="font-display text-5xl text-center py-6">
        How's the sky looking today?
      </h1>

      <SearchBar onSearch={setLocation} />

      {loading && <p className="text-center">Loading...</p>}

      {data && location && !loading && (
        <div className="flex flex-col md:flex-row gap-5 w-full mt-3">
          <div className="flex flex-col w-full">
            <LocationWeather
              location={`${location.name}, ${location.country}`}
              currentForecast={data.current}
            />
            <DailyForecastTimeline dailyForecast={data.dailyForecast} />
          </div>

          <div className="w-full md:w-md">
            <HourlyForecastList hourlyForecast={data.hourlyForecasts} />
          </div>
        </div>
      )}
    </main>
  );
}

export default App;
