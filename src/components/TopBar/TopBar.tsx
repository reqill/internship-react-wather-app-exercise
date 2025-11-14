import logo from "../../assets/images/logo.svg";
import { UnitSelect } from "../UnitSelect";

export const TopBar = () => {
  return (
    <div className="flex flex-row justify-between items-center w-full">
      <img src={logo} alt="Logo" />
      <UnitSelect />
    </div>
  );
};
