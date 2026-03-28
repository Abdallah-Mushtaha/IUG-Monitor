import { Link } from "react-router-dom";
import type { LucideIcon } from "lucide-react";

interface NavItemProps {
  to?: string;
  onClick?: () => void;
  icon: LucideIcon;
  label: string;
  isActive?: boolean;
  variant?: "default" | "danger";
}

export function NavItem({
  to,
  onClick,
  icon: Icon,
  label,
  isActive,
  variant = "default",
}: NavItemProps) {
  const baseStyles =
    "flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition font-medium w-full";
  const activeStyles = isActive
    ? "bg-blue-50 text-blue-700"
    : "text-gray-600 hover:bg-gray-100";
  const dangerStyles = "text-red-600 hover:bg-red-50";

  const content = (
    <>
      <Icon className="w-5 h-5" />
      <span>{label}</span>
    </>
  );

  if (to) {
    return (
      <Link
        to={to}
        onClick={onClick}
        className={`${baseStyles} ${activeStyles}`}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variant === "danger" ? dangerStyles : activeStyles} cursor-pointer`}
    >
      {content}
    </button>
  );
}
