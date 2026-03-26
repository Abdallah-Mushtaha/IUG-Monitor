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
import FormInput from "./FormInput";
import TermsCheckbox from "./TermsCheckbox";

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

      <FormInput
        id="dateOfBirth"
        name="dateOfBirth"
        type="date"
        value={formData.dateOfBirth}
        placeholder="الميلاد"
        error={errors.dateOfBirth}
        icon={<Calendar className="w-4 h-4" />}
        onChange={(val) => handleChange("dateOfBirth", val)}
      />

      <div className="relative">
        <select
          className={`w-full h-[48px] px-4 bg-slate-50 border ${errors.gender ? "border-red-400" : "border-slate-200"} rounded-xl text-sm font-bold outline-none focus:border-blue-600 appearance-none ${formData.gender === "" ? "text-slate-400" : "text-slate-700"}`}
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

      <FormInput
        id="university"
        name="university"
        type="text"
        value={formData.university}
        placeholder="الجامعة"
        error={errors.university}
        icon={<School className="w-4 h-4" />}
        onChange={(val) => handleChange("university", val)}
      />
      <FormInput
        id="major"
        name="major"
        type="text"
        value={formData.major}
        placeholder="التخصص"
        error={errors.major}
        icon={<BookOpen className="w-4 h-4" />}
        onChange={(val) => handleChange("major", val)}
      />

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
        className="col-span-2 h-12 bg-blue-600 text-white font-black rounded-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg disabled:bg-blue-300"
      >
        <span>
          {mutation.isPending ? "جاري الإنشاء..." : "إنشاء الحساب الآن"}
        </span>
        <ChevronLeft className="w-5 h-5" />
      </button>
    </form>
  );
}
