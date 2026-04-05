import { X } from "lucide-react";
import { NavItem } from "./Parts/NavItem";
import { NavItemSkeleton } from "./Parts/NavItemSkeleton";

export function SidebarHeader({ isLoading, userData, onClose, isActive }: any) {
  return (
    <>
      <div className="md:hidden p-4 border-b border-gray-200 flex justify-between items-center">
        <h3 className="font-bold text-gray-900">القائمة</h3>
        <button
          onClick={onClose}
          className="p-1 hover:bg-gray-200 rounded cursor-pointer"
        >
          <X className="w-6 h-6 text-gray-600" />
        </button>
      </div>

      {!userData && isLoading ? (
        <NavItemSkeleton />
      ) : (
        <div className="p-4 border-b border-gray-200">
          <NavItem
            to="/Analytical"
            onClick={onClose}
            label={`${userData?.firstName} ${userData?.lastName}`}
            isActive={isActive("/Analytical")}
            icon={() => (
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold shrink-0">
                {(userData?.firstName || "U").substring(0, 2).toUpperCase()}
              </div>
            )}
          />
        </div>
      )}
    </>
  );
}
