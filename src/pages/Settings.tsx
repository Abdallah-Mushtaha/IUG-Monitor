import { useState, useEffect } from "react";
import { useUser } from "../hooks/useUser";
import { logoutUser } from "../services/authService";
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
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    dateOfBirth: "",
    gender: "",
    university: "",
    major: "",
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
        dateOfBirth: user.dateOfBirth ? user.dateOfBirth.split("T")[0] : "",
        gender: user.gender || "",
        university: user.university || "",
        major: user.major || "",
      });
    }
  }, [user]);

  const handleUpdate = async (e: any) => {
    e.preventDefault();

    if (isSaving) return;

    if (!formData.firstName || !formData.lastName || !formData.email) {
      toast.error("يرجى ملء الحقول الأساسية");
      return;
    }

    const isEmailChanged = user?.email !== formData.email;

    try {
      const payload = {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email.trim(),
        dateOfBirth: formData.dateOfBirth
          ? new Date(formData.dateOfBirth).toISOString()
          : null,
        gender: formData.gender,
        university: formData.university.trim(),
        major: formData.major.trim(),
      };

      await updateProfile(payload);

      if (isEmailChanged) {
        toast.success("تم تحديث البريد الإلكتروني. يرجى تسجيل الدخول مجدداً.");
        queryClient.clear();
        await logoutUser();
        window.location.href = "/login";
      } else {
        toast.success("تم تحديث كافة البيانات الشخصية بنجاح!");
        setIsModalOpen(false);
      }
    } catch (err: any) {
      if (err.response?.status === 409) {
        toast.error("هذا البريد الإلكتروني مستخدم بالفعل");
      } else if (err.response?.status === 400) {
        toast.error("خطأ في البيانات المدخلة، يرجى التحقق من الصيغة.");
      } else {
        toast.error("فشل تحديث البيانات، حاول مرة أخرى لاحقاً.");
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
