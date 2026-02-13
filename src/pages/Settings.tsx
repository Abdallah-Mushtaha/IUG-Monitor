import { useState } from "react";
import { useUser } from "../hooks/useUser";
import { Sidebar } from "../Components/Dashboard/Sidebar";
import { SettingsHeader } from "../Components/Settings/SettingsHeader";
import ProfileSettings from "../Components/Settings/ProfileSettings";
/*************  ✨ Windsurf Command ⭐  *************/
/**
 * Settings page.
 *
 * This page allows the user to edit their profile information and notification preferences.
 *
 * It uses the `useUser` hook to fetch the user's profile information and the `updateProfile` function to update the user's profile information.
 *
 * The page is divided into two sections: the first section contains a form to edit the user's profile information, and the second section contains a form to edit the user's notification preferences.
 *
 * The page also displays any errors that occur when the user submits the form.
 */
/*******  2d076e7e-d5aa-49ae-abb9-c5545252e369  *******/ import NotificationPreferences from "../Components/Settings/NotificationPreferences";

export default function Settings() {
  const { user, updateProfile, isSaving } = useUser();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      setErrors({
        name: !formData.name ? "الاسم مطلوب" : "",
        email: !formData.email ? "البريد الإلكتروني مطلوب" : "",
      });
      return;
    }
    updateProfile(formData);
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden" dir="rtl">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col">
        <SettingsHeader
          sidebarOpen={sidebarOpen}
          onToggle={() => setSidebarOpen(!sidebarOpen)}
        />
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-2xl space-y-6">
            <ProfileSettings
              user={user}
              formData={formData}
              errors={errors}
              isSaving={isSaving}
              onInputChange={handleInputChange}
              onSave={handleSave}
            />
            <NotificationPreferences />
          </div>
        </div>
      </div>
    </div>
  );
}
