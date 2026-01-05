import { type ReactNode } from "react";

interface CardProps {
  title?: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export const Card = ({
  title,
  children,
  className = "",
  onClick,
}: CardProps) => {
  return (
    <div
      className={`border border-gray-200 rounded-lg shadow-md p-6 ${
        onClick ? "cursor-pointer hover:shadow-lg transition-shadow" : ""
      } ${className}`}
      onClick={onClick}
    >
      {title && (
        <h3 className="text-lg font-semibold mb-4 text-gray-800">{title}</h3>
      )}
      <div className="text-gray-600">{children}</div>
    </div>
  );
};
