import { BaseCard } from "../BaseCard";

export type LocationStatsCardProps = {
  label: string;
  value: string | number;
};

export const LocationStatsCard = ({ label, value }: LocationStatsCardProps) => {
  return (
    <BaseCard className="p-4 rounded-md">
      <p className="text-sm font-medium text-neutral-300">{label}</p>
      <p className="text-2xl font-extralight text-neutral-100 mt-2 tracking-wide">
        {value}
      </p>
    </BaseCard>
  );
};
