import { Link } from "react-router-dom";
import { ArrowBigLeftDashIcon, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { AnimatedTitle } from "../sharedComponents/AnimatedTitle";

export const Hero = () => {
  const paragraphText =
    "راقب وحلّل وارتقِ ببحثك مع ملاحظات ذكية من الذكاء الاصطناعي. احصل على رؤى فورية وتحليل شامل للمستندات وإرشادات أكاديمية شخصية.";
  const paragraphChars = Array.from(paragraphText);

  const typingVars = {
    animate: {
      transition: {
        staggerChildren: 0.03,
        delayChildren: 1.5,
      },
    },
  };

  const charVars = {
    initial: { display: "none" },
    animate: { display: "inline" },
  };

  return (
    <div className="text-center mb-16 px-4 p-3 font-sans">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-2 mb-8 px-4 py-2 bg-blue-100 rounded-full text-blue-600 text-sm font-medium"
      >
        <Sparkles className="w-4 h-4" />
        <span>تميز أكاديمي بقوة الذكاء الاصطناعي</span>
      </motion.div>

      <AnimatedTitle
        text="مساعدك الذكي لتميز البحث العلمي"
        highlightIndex={2}
        className="text-4xl sm:text-5xl md:text-7xl font-black text-gray-900 mb-8"
      />
      <div className="text-lg sm:text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed dir-rtl min-h-[4em] relative flex flex-wrap items-center justify-center">
        <motion.p variants={typingVars} animate="animate" className="inline">
          {paragraphChars.map((char, index) => (
            <motion.span key={index} variants={charVars}>
              {char}
            </motion.span>
          ))}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{
              duration: 0.8,
              repeat: Infinity,
              ease: "linear",
              delay: 1.5,
            }}
            className="inline-block w-[2px] h-[1em] bg-blue-500 ml-1 translate-y-[0.15em]"
          />
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row gap-4 justify-center items-center"
      >
        <Link to="/signup" className="w-full sm:w-auto">
          <button className="px-8 h-12 rounded-full w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white text-base font-bold transition-all hover:shadow-lg hover:shadow-blue-200 active:scale-95 flex items-center justify-center gap-2 cursor-pointer">
            ابدأ رحلتك مجاناً
            <ArrowBigLeftDashIcon className="w-5 h-5" />
          </button>
        </Link>
        <Link to="/login" className="w-full sm:w-auto">
          <button className="px-8 h-12 rounded-full w-full sm:w-auto border border-gray-300 text-gray-800 text-base font-semibold hover:bg-gray-50 transition-all active:scale-95 cursor-pointer">
            تسجيل الدخول
          </button>
        </Link>
      </motion.div>
    </div>
  );
};
