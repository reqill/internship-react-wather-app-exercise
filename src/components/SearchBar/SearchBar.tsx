import { useMemo, useState } from "react";
import searchIcon from "../../assets/images/icon-search.svg";
import type { CityLocation } from "../../types/city";
import { CITY_LOCATIONS } from "../../constants/cities";
import {
  Combobox,
  ComboboxOption,
  ComboboxInput,
  ComboboxOptions,
} from "@headlessui/react";

export type SearchBarProps = {
  onSearch: (location: CityLocation) => void;
};

export const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [search, setSearch] = useState("");
  const [selectedLocation, setSelectedLocation] = useState<CityLocation | null>(
    null
  );

  const filteredLocations = useMemo(() => {
    if (search.trim() === "") {
      return [];
    }
    return CITY_LOCATIONS.filter((location) =>
      location.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const handleSearch = () => {
    if (selectedLocation) {
      onSearch(selectedLocation);
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-4 w-full max-w-lg mx-auto">
      <Combobox
        value={selectedLocation}
        onChange={setSelectedLocation}
        onClose={() => setSearch("")}
        as="div"
        className="grow relative"
      >
        <div className="bg-neutral-800 rounded-lg flex items-center gap-3 pl-4.5 pr-1 flex-row h-11">
          <img src={searchIcon} alt="Search" className="size-4.5" />
          <ComboboxInput
            aria-label="Search for a place"
            className="outline-none bg-transparent border-none w-full font-light tracking-wide text-white placeholder:text-neutral-400"
            placeholder="Search for a place..."
            displayValue={(location: CityLocation | null) =>
              location?.name || ""
            }
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <ComboboxOptions className="absolute top-full left-0 right-0 border border-neutral-700 bg-neutral-800 rounded-lg mt-1 empty:invisible max-h-60 overflow-y-auto shadow-lg z-10">
          {filteredLocations.map((location) => (
            <ComboboxOption
              key={location.name}
              value={location}
              className="data-focus:bg-neutral-700 cursor-pointer px-4 py-2 text-white hover:bg-neutral-700 transition"
            >
              {location.name}
            </ComboboxOption>
          ))}
        </ComboboxOptions>
      </Combobox>
      <button
        className="bg-blue-500 rounded-lg px-5 py-2.5 hover:bg-blue-700 transition cursor-pointer text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        onClick={handleSearch}
        disabled={!selectedLocation}
      >
        Search
      </button>
    </div>
  );
};
