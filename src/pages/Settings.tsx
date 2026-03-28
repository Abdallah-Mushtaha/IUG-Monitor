import { useState, useEffect } from "react";
import { useUser } from "../hooks/useUser";
import { logoutUser } from "../api/axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import SettingsLayout from "../Components/Settings/SettingsLayout";
import ProfileInfoSection from "../Components/Settings/ProfileInfoSection";
import NotificationSection from "../Components/Settings/NotificationSection";
import ProfileEditModal from "../Components/Settings/ProfileEditModal";
import ChangePasswordSection from "../Components/Settings/ChangePasswordSection";

export default function Settings() {
  const { user, updateProfile, isSaving } = useUser();
  const navigate = useNavigate();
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

  const currentSessionTitle =
    localStorage.getItem("lastUploadedSessionTitle") || "";

  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
      });
    }
  }, [user]);

  const handleUpdate = async (e: any) => {
    e.preventDefault();
    const isEmailChanged = user?.email !== formData.email;

    try {
      await updateProfile(formData);
      setIsModalOpen(false);

      if (isEmailChanged) {
        toast.success(
          "تم تحديث البريد الإلكتروني بنجاح. سيتم تحويلك لتسجيل الدخول.",
        );
        await logoutUser();
        navigate("/login", { replace: true });
      } else {
        toast.success("تم تحديث البيانات بنجاح!");
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || "حدث خطأ أثناء التحديث");
    }
  };

  return (
    <SettingsLayout>
      <ProfileInfoSection user={user} onEdit={() => setIsModalOpen(true)} />

      <ChangePasswordSection />

      <NotificationSection
        notifications={notifications}
        setNotifications={setNotifications}
        currentSessionTitle={currentSessionTitle}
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
