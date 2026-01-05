import { type ReactNode, useState } from "react";

interface HeaderProps {
  title: string;
  icon?: string;
  actions?: ReactNode;
  className?: string;
  background?: string;
}

export const Header = ({
  title,
  actions,
  className = "",
  icon,
  background,
}: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header
      className={`${background ?? "bg-white"} border-b border-gray-200 shadow-sm ${className}`}
    >
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-2">
          {icon && <img className="max-w-12" src={icon} />}
          <h1 className="text-xl font-semibold">{title}</h1>
        </div>
        {actions && (
          <div className="relative">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md hover:bg-gray-100 transition-colors"
              aria-label="Menu"
            >
              <svg
                className="w-6 h-6 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>

            {isMenuOpen && (
              <div
                className={`absolute right-0 mt-2 py-2 w-48 ${background ?? "bg-white"} rounded-md shadow-lg border border-gray-200 z-10`}
              >
                <div onClick={() => setIsMenuOpen(false)}>{actions}</div>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
};
