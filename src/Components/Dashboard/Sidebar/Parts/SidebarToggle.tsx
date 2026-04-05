import { Menu, X } from "lucide-react";

export function SidebarToggle({
  onClick,
  isOpen,
}: {
  onClick: () => void;
  isOpen: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition cursor-pointer"
    >
      {isOpen ? (
        <X className="w-6 h-6 text-gray-700" />
      ) : (
        <Menu className="w-6 h-6 text-gray-700" />
      )}
    </button>
  );
}
