import {
  User,
  Mail,
  Calendar,
  School,
  BookOpen,
  Lock,
  EyeOff,
  Eye,
  ChevronLeft,
} from "lucide-react";
import Select from "react-select";
import FormInput from "./FormInput";
import TermsCheckbox from "./TermsCheckbox";
import { GAZA_UNIVERSITIES, WORLD_MAJORS } from "./constants/academicData";
import { useMemo } from "react";

export default function SignupForm({
  formData,
  handleChange,
  handleSubmit,
  errors,
  mutation,
  showPassword,
  setShowPassword,
  showConfirmPassword,
  setShowConfirmPassword,
}: any) {
  const universityOptions = useMemo(
    () => GAZA_UNIVERSITIES.map((uni) => ({ value: uni, label: uni })),
    [],
  );

  const majorOptions = useMemo(
    () =>
      Object.entries(WORLD_MAJORS).map(([category, subjects]) => ({
        label: category,
        options: subjects.map((subject) => ({
          value: subject,
          label: subject,
        })),
      })),
    [],
  );

  const maxBirthDate = useMemo(() => {
    const today = new Date();
    const maxYear = today.getFullYear() - 19;
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    return `${maxYear}-${month}-${day}`;
  }, []);

  const handleDateChange = (val: string) => {
    if (val > maxBirthDate) {
      handleChange("dateOfBirth", "");
      return;
    }
    handleChange("dateOfBirth", val);
  };

  const customSelectStyles = (hasError: boolean) => ({
    control: (base: any, state: any) => ({
      ...base,
      height: "48px",
      borderRadius: "12px",
      backgroundColor: "#f8fafc",
      borderColor: hasError
        ? "#f87171"
        : state.isFocused
          ? "#2563eb"
          : "#e2e8f0",
      paddingRight: "35px",
      fontSize: "14px",
      fontWeight: "700",
      boxShadow: "none",
      "&:hover": { borderColor: "#2563eb" },
    }),
    placeholder: (base: any) => ({ ...base, color: "#94a3b8" }),
    menu: (base: any) => ({
      ...base,
      borderRadius: "12px",
      zIndex: 50,
      overflow: "hidden",
    }),
    option: (base: any, state: any) => ({
      ...base,
      backgroundColor: state.isFocused ? "#eff6ff" : "white",
      color: "#1e293b",
      fontSize: "13px",
      fontWeight: "600",
      cursor: "pointer",
      "&:active": { backgroundColor: "#dbeafe" },
    }),
  });

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-2 gap-x-3 sm:gap-x-4 gap-y-3"
    >
      <FormInput
        id="firstName"
        name="firstName"
        type="text"
        value={formData.firstName}
        placeholder="الاسم"
        error={errors.firstName}
        icon={<User className="w-4 h-4" />}
        onChange={(val) => handleChange("firstName", val)}
      />
      <FormInput
        id="lastName"
        name="lastName"
        type="text"
        value={formData.lastName}
        placeholder="العائلة"
        error={errors.lastName}
        icon={<User className="w-4 h-4" />}
        onChange={(val) => handleChange("lastName", val)}
      />

      <div className="col-span-2">
        <FormInput
          id="email"
          name="email"
          type="email"
          value={formData.email}
          placeholder="البريد الجامعي الرسمي"
          error={errors.email}
          icon={<Mail className="w-4 h-4" />}
          onChange={(val) => handleChange("email", val)}
        />
      </div>

      <div className="group relative">
        <FormInput
          id="dateOfBirth"
          name="dateOfBirth"
          type="date"
          value={formData.dateOfBirth}
          placeholder="الميلاد"
          error={errors.dateOfBirth}
          icon={<Calendar className="w-4 h-4" />}
          max={maxBirthDate}
          onChange={handleDateChange}
        />

        <div className="absolute -top-8 right-0 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          يجب أن يكون عمرك 19 عاماً أو أكثر
          <div className="absolute -bottom-1 right-3 w-2 h-2 bg-slate-800 rotate-45"></div>
        </div>
      </div>

      <div className="relative">
        <select
          className={`w-full h-[48px] px-4 bg-slate-50 border ${
            errors.gender ? "border-red-400" : "border-slate-200"
          } rounded-xl text-sm font-bold outline-none focus:border-blue-600 appearance-none ${
            formData.gender === "" ? "text-slate-400" : "text-slate-700"
          }`}
          value={formData.gender}
          onChange={(e) => handleChange("gender", e.target.value)}
        >
          <option value="" disabled hidden>
            الجنس
          </option>
          <option value="0">ذكر</option>
          <option value="1">أنثى</option>
        </select>
        <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-[10px]">
          ▼
        </div>
      </div>

      <div className="relative">
        <School className="absolute right-3 top-[16px] w-4 h-4 text-slate-400 z-10" />
        <Select
          placeholder="الجامعة"
          options={universityOptions}
          styles={customSelectStyles(!!errors.university)}
          isRtl={true}
          isSearchable={true}
          onChange={(opt: any) => handleChange("university", opt?.value)}
        />
        {errors.university && (
          <p className="text-[10px] text-red-500 mt-1 px-1">
            {errors.university}
          </p>
        )}
      </div>

      <div className="relative">
        <BookOpen className="absolute right-3 top-[16px] w-4 h-4 text-slate-400 z-10" />
        <Select
          placeholder="التخصص"
          options={majorOptions}
          styles={customSelectStyles(!!errors.major)}
          isRtl={true}
          isSearchable={true}
          onChange={(opt: any) => handleChange("major", opt?.value)}
        />
        {errors.major && (
          <p className="text-[10px] text-red-500 mt-1 px-1">{errors.major}</p>
        )}
      </div>

      <FormInput
        id="password"
        name="password"
        type={showPassword ? "text" : "password"}
        value={formData.password}
        placeholder="الكلمة"
        error={errors.password}
        icon={<Lock className="w-4 h-4" />}
        iconRight={
          showPassword ? (
            <EyeOff className="w-4 h-4 text-slate-400" />
          ) : (
            <Eye className="w-4 h-4 text-slate-400" />
          )
        }
        onIconRightClick={() => setShowPassword(!showPassword)}
        onChange={(val) => handleChange("password", val)}
      />
      <FormInput
        id="confirmPassword"
        name="confirmPassword"
        type={showConfirmPassword ? "text" : "password"}
        value={formData.confirmPassword}
        placeholder="تأكيد"
        error={errors.confirmPassword}
        icon={<Lock className="w-4 h-4" />}
        iconRight={
          showConfirmPassword ? (
            <EyeOff className="w-4 h-4 text-slate-400" />
          ) : (
            <Eye className="w-4 h-4 text-slate-400" />
          )
        }
        onIconRightClick={() => setShowConfirmPassword(!showConfirmPassword)}
        onChange={(val) => handleChange("confirmPassword", val)}
      />

      <div className="col-span-2 py-1">
        <TermsCheckbox
          checked={formData.acceptedTerms}
          onChange={(val) => handleChange("acceptedTerms", val)}
          error={errors.acceptedTerms}
        />
      </div>

      <button
        type="submit"
        disabled={mutation.isPending}
        className="col-span-2 h-12 bg-blue-600 text-white font-black rounded-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg disabled:bg-blue-300 cursor-pointer"
      >
        <span>
          {mutation.isPending ? "جاري الإنشاء..." : "إنشاء الحساب الآن"}
        </span>
        <ChevronLeft className="w-5 h-5" />
      </button>
    </form>
  );
}
