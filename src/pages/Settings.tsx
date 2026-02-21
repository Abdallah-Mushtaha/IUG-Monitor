import { useState, useEffect } from "react";
import { useUser } from "../hooks/useUser";
import SettingsLayout from "../Components/Settings/SettingsLayout";
import ProfileInfoSection from "../Components/Settings/ProfileInfoSection";
import NotificationSection from "../Components/Settings/NotificationSection";
import ProfileEditModal from "../Components/Settings/ProfileEditModal";

export default function Settings() {
  const { user, updateProfile, isSaving } = useUser();

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    studentId: "",
    major: "",
    college: "",
    graduationYear: "",
  });

  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    followUpAlerts: false,
  });

  useEffect(() => {
    if (!user) return;

    setFormData((prev) => {
      const newData = {
        name: user.name || "",
        email: user.email || "",
        studentId: user.studentId || "",
        major: user.major || "",
        college: user.college || "",
        graduationYear: user.graduationYear || "",
      };

      return JSON.stringify(prev) === JSON.stringify(newData) ? prev : newData;
    });
  }, [user]);

  return (
    <SettingsLayout>
      <ProfileInfoSection user={user} onEdit={() => setIsModalOpen(true)} />

      <NotificationSection
        notifications={notifications}
        setNotifications={setNotifications}
      />

      <ProfileEditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        formData={formData}
        setFormData={setFormData}
        onSubmit={async (e: any) => {
          e.preventDefault();
          await updateProfile(formData);
          setIsModalOpen(false);
        }}
        isSaving={isSaving}
      />
    </SettingsLayout>
  );
}
