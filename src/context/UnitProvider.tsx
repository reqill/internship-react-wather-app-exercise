import { createContext, useContext, useState, type ReactNode } from "react";

export type Unit = "metric" | "imperial";
export type UnitCategory = "temperature" | "speed" | "distance";

type UnitContextType = {
  temperatureUnit: Unit;
  speedUnit: Unit;
  distanceUnit: Unit;
  changeUnit: (category: UnitCategory, unit: Unit) => void;
};

const UnitContext = createContext<UnitContextType>({
  temperatureUnit: "metric",
  speedUnit: "metric",
  distanceUnit: "metric",
  changeUnit: () => {},
});

export const UnitProvider = ({ children }: { children: ReactNode }) => {
  const [temperatureUnit, setTemperatureUnit] = useState<Unit>("metric");
  const [speedUnit, setSpeedUnit] = useState<Unit>("metric");
  const [distanceUnit, setDistanceUnit] = useState<Unit>("metric");

  const changeUnit = (category: UnitCategory, unit: Unit) => {
    switch (category) {
      case "temperature":
        setTemperatureUnit(unit);
        break;
      case "speed":
        setSpeedUnit(unit);
        break;
      case "distance":
        setDistanceUnit(unit);
        break;
      default:
        break;
    }
  };

  return (
    <UnitContext.Provider
      value={{
        temperatureUnit,
        speedUnit,
        distanceUnit,
        changeUnit,
      }}
    >
      {children}
    </UnitContext.Provider>
  );
};

export const useUnitContext = () => {
  const context = useContext(UnitContext);

  if (!context) {
    throw new Error("useUnitContext must be used within a UnitProvider");
  }

  return context;
};
