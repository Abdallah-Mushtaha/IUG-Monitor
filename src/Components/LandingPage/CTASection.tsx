import { Link } from "react-router-dom";
import { motion } from "framer-motion";
export const CTASection = () => (
  <section className="bg-blue-600 text-white py-12 md:py-16 overflow-hidden">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="max-w-4xl mx-auto px-6 sm:px-6 lg:px-8 text-center"
    >
      <h2 className="text-2xl sm:text-4xl font-bold mb-4 leading-tight">
        هل أنت مستعد لرفع مستوى بحثك؟
      </h2>
      <p className="text-base sm:text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
        انضم إلى الطلاب في جامعة الإسلامية بغزة في تحويل بحثهم بمساعدة الذكاء
        الاصطناعي الذكية.
      </p>
      <Link to="/signup" className="inline-block">
        <button className="w-full sm:w-auto px-8 h-11 rounded-md bg-white text-blue-600 text-base font-medium hover:bg-gray-50 transition flex items-center justify-center gap-2 mx-auto cursor-pointer">
          ابدأ رحلتك
          <ArrowIcon />
        </button>
      </Link>
    </motion.div>
  </section>
);

const ArrowIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="rtl:rotate-180"
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);
