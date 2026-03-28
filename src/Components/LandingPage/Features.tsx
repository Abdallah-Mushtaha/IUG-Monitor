import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";
interface Feature {
  title: string;
  description: string;
}

export const Features = ({ features }: { features: Feature[] }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mt-16 md:mt-24 pt-12 md:pt-16 border-t border-gray-200 px-6 md:px-0">
      {features.map((feature, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: idx * 0.1 }}
          className="flex flex-col items-center text-center group"
        >
          <div className="w-14 h-14 md:w-12 md:h-12 bg-blue-100 rounded-xl md:rounded-lg flex items-center justify-center mb-5 md:mb-4 transition-transform group-hover:scale-105">
            <BookOpen className="w-7 h-7 md:w-6 md:h-6 text-blue-600" />
          </div>
          <h3 className="text-xl md:text-lg font-bold md:font-semibold text-gray-900 mb-3 md:mb-2">
            {feature.title}
          </h3>
          <p className="text-gray-600 leading-relaxed md:leading-normal max-w-xs md:max-w-none text-base md:text-sm">
            {feature.description}
          </p>
        </motion.div>
      ))}
    </div>
  );
};
