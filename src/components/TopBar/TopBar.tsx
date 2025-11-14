import logo from "../../assets/images/logo.svg";
import settingIcon from "../../assets/images/icon-units.svg";
import dropdownIcon from "../../assets/images/icon-dropdown.svg";

export const TopBar = () => {
  return (
    <div className="flex flex-row justify-between items-center w-full">
      <img src={logo} alt="Logo" />
      <button className="bg-neutral-700 text-neutral-100 font-light px-4 py-2 rounded-md flex gap-2">
        <img src={settingIcon} alt="Settings" />
        Units
        <img src={dropdownIcon} alt="Dropdown" />
      </button>
    </div>
  );
};
