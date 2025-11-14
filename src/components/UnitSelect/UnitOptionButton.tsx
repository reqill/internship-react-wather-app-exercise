import { MenuItem } from "@headlessui/react";
import iconCheckMark from "../../assets/images/icon-checkmark.svg";

type UnitOptionButtonProps = {
  label: string;
  isSelected: boolean;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
};

export const UnitOptionButton = ({
  label,
  isSelected,
  onClick,
}: UnitOptionButtonProps) => {
  return (
    <MenuItem>
      <button
        onClick={onClick}
        className={`w-full text-left px-3 py-2 mb-px rounded-md text-neutral-100 transition-colors flex items-center justify-between ${
          isSelected ? "bg-neutral-600" : "hover:bg-neutral-600"
        }`}
      >
        {label}
        {isSelected && (
          <img src={iconCheckMark} alt="Selected" className="w-4 h-4" />
        )}
      </button>
    </MenuItem>
  );
};
