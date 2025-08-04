import { motion } from "framer-motion";

const LoadingSpinner = () => {
  return (
    <div className="flex h-96 items-center justify-center">
      <motion.div
        className="h-16 w-16 rounded-full border-4 border-pink-500 border-t-transparent"
        animate={{ rotate: 360 }}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </div>
  );
};

export default LoadingSpinner;
