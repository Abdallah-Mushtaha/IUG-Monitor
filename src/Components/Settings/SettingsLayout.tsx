import { Sidebar } from "../Dashboard/Sidebar";
import { SettingsHeader } from "./SettingsHeader";

export default function SettingsLayout({ children }: any) {
  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden" dir="rtl">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <SettingsHeader />

        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-4xl mx-auto">{children}</div>
        </div>
      </div>
    </div>
  );
}
