import { useState, type ChangeEvent } from "react";

interface TextEditorProps {
  initialValue?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
  className?: string;
}

export const TextEditor = ({
  initialValue = "",
  placeholder = "Start typing...",
  onChange,
  className,
}: TextEditorProps) => {
  const [value, setValue] = useState(initialValue);

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    setValue(newValue);
    onChange?.(newValue);
  };

  return (
    <textarea
      value={value}
      onChange={handleChange}
      placeholder={placeholder}
      className={`w-full h-64 p-4 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${className}`}
    />
  );
};
