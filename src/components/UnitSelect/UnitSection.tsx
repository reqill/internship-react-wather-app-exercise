import type { Unit, UnitCategory } from "../../context/UnitProvider";
import { UnitOptionButton } from "./UnitOptionButton";

type UnitSectionProps = {
  title: string;
  category: UnitCategory;
  currentUnit: Unit;
  metricLabel: string;
  imperialLabel: string;
  onUnitChange: (
    e: React.MouseEvent<HTMLButtonElement>,
    callback: () => void
  ) => void;
  changeUnit: (category: UnitCategory, unit: Unit) => void;
};

export const UnitSection = ({
  title,
  category,
  currentUnit,
  metricLabel,
  imperialLabel,
  onUnitChange,
  changeUnit,
}: UnitSectionProps) => {
  return (
    <>
      <div className="mb-1 mt-px border-t border-neutral-600" />
      <div className="px-2 py-1">
        <div className="text-neutral-300 ml-2 text-xs font-light mb-1">
          {title}
        </div>
        <UnitOptionButton
          label={metricLabel}
          isSelected={currentUnit === "metric"}
          onClick={(e) => onUnitChange(e, () => changeUnit(category, "metric"))}
        />
        <UnitOptionButton
          label={imperialLabel}
          isSelected={currentUnit === "imperial"}
          onClick={(e) =>
            onUnitChange(e, () => changeUnit(category, "imperial"))
          }
        />
      </div>
    </>
  );
};
