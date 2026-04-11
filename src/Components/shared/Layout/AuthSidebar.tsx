import { useEffect, useState } from "react";
import { School, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { api } from "../../../services/axiosInstance";

interface AnimatedTitleProps {
  text: string;
  className?: string;
  highlightIndex?: number;
  as?: "h1" | "p";
  delay?: number;
}

const AnimatedText = ({
  text,
  className,
  highlightIndex,
  as = "h1",
  delay = 0.2,
}: AnimatedTitleProps) => {
  const words = text.split(" ");
  const Tag = motion[as as keyof typeof motion] as any;

  const containerVars = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: delay,
      },
    },
  };

  const wordVars = {
    initial: { opacity: 0, y: 15 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.2, 0.65, 0.3, 0.9] },
    },
  };

  return (
    <Tag
      variants={containerVars}
      initial="initial"
      animate="animate"
      className={`flex flex-wrap gap-x-[0.3em] gap-y-1 ${className}`}
    >
      {words.map((word, index) => (
        <motion.span
          key={index}
          variants={wordVars}
          className={index === highlightIndex ? "text-blue-300" : ""}
        >
          {word}
        </motion.span>
      ))}
    </Tag>
  );
};

interface AuthSidebarProps {
  title: string;
  description: string;
  highlightIndex?: number;
}

export default function AuthSidebar({
  title,
  description,
  highlightIndex,
}: AuthSidebarProps) {
  const [studentsCount, setStudentsCount] = useState<number>(150);

  useEffect(() => {
    const fetchCount = async () => {
      try {
        const { data } = await api.get("/students/GetStudentsCount");
        if (data && data > 0) {
          setStudentsCount(data);
        } else {
          setStudentsCount(150);
        }
      } catch (error) {
        console.error(error);
        setStudentsCount(150);
      }
    };
    fetchCount();
  }, []);

  const studentImages = [
    "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=100&h=100&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&h=100&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&h=100&auto=format&fit=crop",
  ];

  return (
    <div className="hidden lg:flex lg:w-[40%] bg-[#0644cc] relative p-10 flex-col justify-between overflow-hidden shadow-[inset_-10px_0_30px_rgba(0,0,0,0.1)]">
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      ></div>

      <div className="absolute top-[-10%] right-[-10%] w-[400px] h-[400px] bg-blue-400 rounded-full blur-[120px] opacity-20"></div>

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-10">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center"
          >
            <School className="text-white w-6 h-6" />
          </motion.div>
          <span className="text-lg font-bold text-blue-100 uppercase tracking-tight">
            IUG Research Monitor
          </span>
        </div>

        <div className="space-y-5">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-white text-[11px] font-medium backdrop-blur-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-300" />
            <span>مستقبل البحث الأكاديمي الذكي</span>
          </motion.div>

          <AnimatedText
            text={title}
            highlightIndex={highlightIndex}
            className="text-4xl font-black text-white leading-tight"
            delay={0.5}
          />

          <AnimatedText
            text={description}
            as="p"
            className="text-blue-50/70 text-base max-w-xs leading-relaxed font-medium"
            delay={0.8}
          />
        </div>
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="relative z-10 p-5 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md"
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex -space-x-2 space-x-reverse">
            {studentImages.map((src, i) => (
              <div
                key={i}
                className="w-7 h-7 rounded-full border-2 border-[#0644cc] bg-slate-300 overflow-hidden"
              >
                <img
                  src={src}
                  alt="student profile"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
          <span className="text-[10px] text-blue-200 font-bold">
            +{studentsCount} طالب مسجل
          </span>
        </div>
        <p className="text-white text-[11px] font-semibold opacity-80">
          مشروع تخرج الجامعة الإسلامية © 2026
        </p>
      </motion.div>
    </div>
  );
}
