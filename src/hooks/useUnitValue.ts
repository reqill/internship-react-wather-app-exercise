import {
  useUnitContext,
  type Unit,
  type UnitCategory,
} from "../context/UnitProvider";

export const useUnitValue = (
  originalValue: number,
  originalUnit: Unit,
  originalUnitCategory: UnitCategory
): number => {
  const { distanceUnit, speedUnit, temperatureUnit } = useUnitContext();

  const getConvertedValue = (): number => {
    if (originalUnitCategory === "temperature") {
      if (originalUnit === temperatureUnit) {
        return originalValue;
      }
      // Celsius to Fahrenheit
      return originalValue * 1.8 + 32;
    }

    if (originalUnitCategory === "speed") {
      if (originalUnit === speedUnit) {
        return originalValue;
      }
      // km/h to mph
      return originalValue * 0.621371;
    }

    if (originalUnitCategory === "distance") {
      if (originalUnit === distanceUnit) {
        return originalValue;
      }
      // mm to inches
      return originalValue * 0.0393701;
    }

    return originalValue;
  };

  return getConvertedValue();
};
