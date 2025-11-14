import type { HTMLAttributes, ReactNode } from "react";

type Props = {
  children?: ReactNode;
  className?: HTMLAttributes<HTMLDivElement>["className"];
};

export const BaseCard = ({ children, className }: Props) => {
  return (
    <div
      className={`bg-neutral-700/70 border border-neutral-700 ${
        className ?? ""
      }`}
    >
      {children}
    </div>
  );
};
