import { type ChangeEvent } from "react";

interface SliderProps {
  value: number;
  step?: number;
  onChange: (value: number) => void;
  className?: string;
  disabled?: boolean;
  label?: string;
}

export const Slider = ({
  value,
  onChange,
  className = "",
  disabled = false,
  label,
  step,
}: SliderProps) => {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const newValue: string | number = parseFloat(event.target.value);
    onChange(newValue);
  };

  return (
    <div className={`flex flex-col space-y-2 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-gray-700">{label}</label>
      )}
      <div className="flex items-center space-x-4">
        <span className="text-sm text-gray-500 min-w-[8px]">0</span>
        <input
          type="range"
          min={0}
          max={10}
          step={step || "any"}
          value={value}
          onChange={handleChange}
          disabled={disabled}
          className={`flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer ${
            disabled ? "opacity-50 cursor-not-allowed" : ""
          } slider`}
          style={{
            background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${
              (value / 10) * 100
            }%, #e5e7eb ${(value / 10) * 100}%, #e5e7eb 100%)`,
          }}
        />
        <span className="text-sm text-gray-500 min-w-[16px]">10</span>
        <div className="min-w-[24px] text-center">
          <span className="text-sm font-semibold">{value}</span>
        </div>
      </div>
    </div>
  );
};
