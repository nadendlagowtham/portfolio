import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";

const Speech = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1 }}
      className="absolute top-10 right-0 md:right-10 bg-white p-4 rounded-2xl rounded-bl-none shadow-2xl z-20 hidden md:block max-w-[200px]"
    >
      <TypeAnimation
        sequence={[
          "I build high-performance web applications.",
          2000,
          "I specialize in React and Three.js.",
          2000,
          "I love minimalist and clean design.",
          2000,
        ]}
        wrapper="span"
        speed={50}
        deletionSpeed={60}
        repeat={Infinity}
        className="text-primary text-xs font-bold leading-tight"
      />
      <div className="absolute -bottom-4 left-0 w-0 h-0 border-t-[16px] border-t-white border-r-[16px] border-r-transparent"></div>
    </motion.div>
  );
};

export default Speech;
