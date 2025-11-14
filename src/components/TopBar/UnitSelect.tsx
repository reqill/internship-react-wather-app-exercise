import { useUnitContext } from "../../context/UnitProvider";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import settingIcon from "../../assets/images/icon-units.svg";
import dropdownIcon from "../../assets/images/icon-dropdown.svg";
import { useRef } from "react";
import { UnitSection } from "../UnitSelect/UnitSection";

export const UnitSelect = () => {
  const { changeUnit, distanceUnit, speedUnit, temperatureUnit } =
    useUnitContext();
  const menuItemsRef = useRef<HTMLDivElement>(null);

  const allMetric =
    temperatureUnit === "metric" &&
    speedUnit === "metric" &&
    distanceUnit === "metric";

  const switchAllUnits = () => {
    const targetSystem = allMetric ? "imperial" : "metric";
    changeUnit("temperature", targetSystem);
    changeUnit("speed", targetSystem);
    changeUnit("distance", targetSystem);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      const activeItemId = menuItemsRef.current?.getAttribute(
        "aria-activedescendant"
      );

      if (!activeItemId) {
        return;
      }

      const activeItem = document.getElementById(activeItemId);

      if (!activeItem) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();
      activeItem.click();
    }
  };

  const handleClick = (
    e: React.MouseEvent<HTMLButtonElement>,
    callback: () => void
  ) => {
    e.preventDefault();
    e.stopPropagation();
    callback();
  };

  return (
    <Menu>
      {({ open }) => (
        <>
          <MenuButton className="bg-neutral-700 text-neutral-100 font-light px-4 py-2 rounded-md flex items-center gap-2">
            <img src={settingIcon} alt="Settings" />
            Units
            <img
              src={dropdownIcon}
              alt="Dropdown"
              className={`transition-transform duration-200 ${
                open ? "rotate-180" : ""
              }`}
            />
          </MenuButton>
          <MenuItems
            ref={menuItemsRef}
            onKeyDown={handleKeyDown}
            anchor="bottom end"
            className="mt-2 w-48 flex flex-col bg-neutral-700 rounded-lg shadow-lg border border-neutral-600 pt-2 pb-1 focus:outline-none text-sm"
          >
            <MenuItem>
              <button
                onClick={(e) => handleClick(e, switchAllUnits)}
                className="text-left px-3 py-2 mx-2 rounded-md text-neutral-100 hover:bg-neutral-600 transition-colors"
              >
                Switch to {allMetric ? "Imperial" : "Metric"}
              </button>
            </MenuItem>

            <UnitSection
              title="Temperature"
              category="temperature"
              currentUnit={temperatureUnit}
              metricLabel="Celsius"
              imperialLabel="Fahrenheit"
              onUnitChange={handleClick}
              changeUnit={changeUnit}
            />

            <UnitSection
              title="Wind Speed"
              category="speed"
              currentUnit={speedUnit}
              metricLabel="km/h"
              imperialLabel="mph"
              onUnitChange={handleClick}
              changeUnit={changeUnit}
            />

            <UnitSection
              title="Precipitation"
              category="distance"
              currentUnit={distanceUnit}
              metricLabel="Millimeters"
              imperialLabel="Inches"
              onUnitChange={handleClick}
              changeUnit={changeUnit}
            />
          </MenuItems>
        </>
      )}
    </Menu>
  );
};
