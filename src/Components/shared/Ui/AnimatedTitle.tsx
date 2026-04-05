import { motion } from "framer-motion";

interface AnimatedTitleProps {
  text: string;
  className?: string;
  highlightIndex?: number;
}

export const AnimatedTitle = ({
  text,
  className,
  highlightIndex,
}: AnimatedTitleProps) => {
  const words = text.split(" ");

  const containerVars = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const wordVars = {
    initial: { opacity: 0, y: 20 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.2, 0.65, 0.3, 0.9] },
    },
  };

  return (
    <motion.h1
      variants={containerVars}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
      className={`flex flex-wrap justify-center gap-x-4 gap-y-1 ${className}`}
    >
      {words.map((word, index) => (
        <motion.span
          key={index}
          variants={wordVars}
          className={index === highlightIndex ? "text-blue-600" : ""}
        >
          {word}
        </motion.span>
      ))}
    </motion.h1>
  );
};
