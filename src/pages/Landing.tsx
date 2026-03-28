import { BookOpen, Sparkles, BarChart3, Zap } from "lucide-react";
import { Navbar } from "../Components/LandingPage/Navbar";
import { Hero } from "../Components/LandingPage/Hero";
import { Features } from "../Components/LandingPage/Features";
import { Benefits } from "../Components/LandingPage/Benefits";
import { CTASection } from "../Components/LandingPage/CTASection";
import { Footer } from "../Components/LandingPage/Footer";

export default function Landing() {
  const benefitsData = [
    {
      icon: Zap,
      title: "تقييم فوري",
      description:
        "احصل على ملاحظات فورية وقابلة للتنفيذ على أوراقك البحثية مع تحليل يعتمد على الذكاء الاصطناعي.",
    },
    {
      icon: BookOpen,
      title: "إدارة المستندات",
      description:
        "رفع وتنظيم عدد غير محدود من المستندات مع التصنيف التلقائي والفهرسة.",
    },
    {
      icon: Sparkles,
      title: "مساعد الذكاء الاصطناعي",
      description:
        "تفاعل مع مساعدنا الذكي للحصول على إرشادات بحثية ونصائح أكاديمية متخصصة.",
    },
    {
      icon: BarChart3,
      title: "لوحة التحكم الأكاديمية",
      description:
        "اعرض محفظتك الشخصية مع السجل والمقاييس الأداء في لمحة واحدة.",
    },
  ];

  const featuresData = [
    {
      title: "مراقبة البحث العلمي",
      description:
        "تتبع وإدارة جميع مستنداتك البحثية في منصة واحدة مركزية مع التنظيم الفوري.",
    },
    {
      title: "تحليل ذكي بالذكاء الاصطناعي",
      description:
        "احصل على ملاحظات ذكية وبناءة يعتمد عليها تكنولوجيا الذكاء الاصطناعي المتقدمة.",
    },
    {
      title: "تحليلات أكاديمية",
      description: "تصور تقدمك برؤى شاملة ومعلومات عن أدائك الأكاديمي.",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section
        id="hero"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32"
      >
        <Hero />

        <div id="features" className="scroll-mt-32">
          <Features features={featuresData} />
        </div>

        <div id="benefits" className="scroll-mt-32">
          <Benefits benefits={benefitsData} />
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
}
