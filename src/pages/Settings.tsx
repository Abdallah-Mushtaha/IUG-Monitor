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
import { useQueryClient } from "@tanstack/react-query";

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

  const queryClient = useQueryClient();

  const handleUpdate = async (e: any) => {
    e.preventDefault();

    if (isSaving) return;

    if (!formData.firstName || !formData.lastName || !formData.email) {
      toast.error("يرجى ملء جميع الحقول");
      return;
    }

    const isEmailChanged = user?.email !== formData.email;

    try {
      const payload = {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email.trim(),
      };

      await updateProfile(payload);

      if (isEmailChanged) {
        toast.success(
          "تم تحديث البريد الإلكتروني بنجاح. يرجى تسجيل الدخول مجدداً.",
        );

        queryClient.clear();

        await logoutUser();

        window.location.href = "/login";
      } else {
        toast.success("تم تحديث البيانات بنجاح!");
        setIsModalOpen(false);
      }
    } catch (err: any) {
      if (err.response?.status === 409) {
        toast.error("هذا الايميل مستخدم بالفعل");
      }
      if (err.response?.status === 400) {
        toast.error(
          "حدث خطأ في البيانات المدخلة. يرجى التحقق وإعادة المحاولة.",
        );
      }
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
