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
    firstName: "",
    lastName: "",
    email: "",
  });

  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    followUpAlerts: false,
  });

  useEffect(() => {
    if (user) {
      console.log(" User data received in Settings:", user);
      setFormData({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
      });
    }
  }, [user]);

  const handleUpdate = async (e: any) => {
    e.preventDefault();
    const targetId = user?.id;

    console.log(" Attempting update for ID:", targetId);
    console.log(" Form Data:", formData);

    try {
      await updateProfile(formData);

      setIsModalOpen(false);

      alert(
        ` تم التحديث بنجاح!\n\n` +
          `ID المستهدف: ${targetId}\n` +
          `البيانات الجديدة:\n` +
          `- الاسم: ${formData.firstName} ${formData.lastName}\n` +
          `- البريد: ${formData.email}`,
      );

      window.location.reload();
    } catch (err: any) {
      console.error(" Update Error:", err);
      const errorMessage = err.response?.data?.message || err.message;
      alert(` فشل التحديث (Error ${err.response?.status}):\n${errorMessage}`);
    }
  };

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
        onSubmit={handleUpdate}
        isSaving={isSaving}
      />
    </SettingsLayout>
  );
}
