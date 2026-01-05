import { useState } from "react";

interface ColorPickerProps {
  initialColor?: string;
  onChange?: (color: string) => void;
  className?: string;
  onClear?: () => void;
}

export const ColorPicker = ({
  initialColor = "#000000",
  onChange,
  className,
}: ColorPickerProps) => {
  const [color, setColor] = useState(initialColor);

  const presetColors = [
    "#FF0000",
    "#00FF00",
    "#0000FF",
    "#FFFF00",
    "#FF00FF",
    "#00FFFF",
    "#FFA500",
    "#800080",
    "#008000",
    "#000080",
    "#808080",
    "#FFFFFF",
  ];

  const handleColorChange = (newColor: string) => {
    setColor(newColor);
  };

  return (
    <div
      className={`flex flex-wrap p-4 gap-2 border border-gray-300 rounded-lg ${className}`}
    >
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">Color Picker</label>
        <input
          type="color"
          value={color}
          onChange={(e) => handleColorChange(e.target.value)}
          className="w-16 h-16 border-2 border-gray-300 rounded cursor-pointer"
        />
      </div>

      <div className="mb-4 grow">
        <label className="block text-sm font-medium mb-2">Hex Code</label>
        <div className="flex gap-2">
          <input
            type="text"
            value={color}
            onChange={(e) => handleColorChange(e.target.value)}
            className="w-full px-3 py-2 mt-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-stone-500"
          />
          <button
            className="p-2 bg-stone-500 text-white rounded hover:bg-stone-600"
            onClick={() => onChange?.(color)}
          >
            Enter
          </button>
        </div>
      </div>

      <div className="basis-full h-0"></div>

      <div>
        <label className="block text-sm font-medium mb-2">Preset Colors</label>
        <div className="grid grid-cols-6 gap-2">
          {presetColors.map((presetColor) => (
            <button
              key={presetColor}
              onClick={() => handleColorChange(presetColor)}
              className="w-8 h-8 rounded border-2 border-gray-300 hover:border-gray-500 transition-colors"
              style={{ backgroundColor: presetColor }}
              title={presetColor}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
