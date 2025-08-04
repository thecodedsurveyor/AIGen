import { FaAngleRight } from "react-icons/fa";
import { motion } from "framer-motion";
import { memo, useMemo } from "react";
import { ImageCard, LogoItem, Button } from "./ui";
import { AI_PLATFORMS, APP_CONFIG } from "../constants";
import { ImageData } from "../types";
import { usePerformance } from "../hooks/usePerformance";
import angel from "../assets/Angel.webp";
import elf from "../assets/ELf.webp";
import heroine from "../assets/Heroine.webp";
import vampire from "../assets/vampire.webp";
import witch from "../assets/Witch.webp";

const HeroSection = memo(() => {
  usePerformance("HeroSection");

  // Memoize static data to prevent unnecessary re-renders
  const images: ImageData[] = useMemo(
    () => [
      { id: "1", src: witch, alt: "AI Image 1", rotation: "-rotate-[22deg]" },
      {
        id: "2",
        src: angel,
        alt: "AI Image 2",
        rotation: "-rotate-12",
        top: "sm:-top-24",
      },
      { id: "3", src: vampire, alt: "AI Image 3", top: "sm:-top-32" },
      {
        id: "4",
        src: elf,
        alt: "AI Image 4",
        rotation: "rotate-12",
        top: "sm:-top-24",
      },
      { id: "5", src: heroine, alt: "AI Image 5", rotation: "rotate-[22deg]" },
    ],
    []
  );

  // Memoize animation variants
  const buttonVariants = useMemo(
    () => ({
      hover: { scale: 1.05 },
      tap: { scale: 0.95 },
    }),
    []
  );

  const imageVariants = useMemo(
    () => ({
      initial: { opacity: 0, y: 50, rotate: 0 },
      animate: { opacity: 1, y: 0, rotate: 0 },
      hover: (index: number) => ({
        scale: 1.05,
        rotate: index % 2 === 0 ? 2 : -2,
        transition: { duration: 0.3 },
      }),
    }),
    []
  );

  return (
    <section className="mx-auto px-4 py-12 sm:px-8 sm:py-20 lg:px-16">
      <div className="mx-auto max-w-7xl text-center">
        {/* Header Section */}
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-block rounded-full border border-white px-6 py-2 text-sm font-semibold text-pink-500 shadow-[0_10px_20px_-4px_rgba(255,48,103,0.3)] md:text-lg"
        >
          {APP_CONFIG.tagline}
        </motion.h3>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="my-8 bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 bg-clip-text text-2xl font-bold text-transparent sm:my-12 sm:text-xl lg:text-7xl xl:text-8xl"
        >
          {APP_CONFIG.heroTitle}
        </motion.h1>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col items-center justify-center gap-4 font-bold sm:flex-row"
        >
          <motion.div
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
          >
            <Button variant="primary">
              <span>Get Started</span>
              <FaAngleRight className="ml-2" />
            </Button>
          </motion.div>
          <motion.div
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
          >
            <Button variant="secondary">
              Learn More
              <FaAngleRight className="ml-2" />
            </Button>
          </motion.div>
        </motion.div>

        {/* Image Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="relative mt-24 flex justify-center gap-4 overflow-hidden py-16 sm:mt-44 sm:gap-8 sm:py-24"
        >
          <div className="flex flex-wrap justify-center gap-4 sm:flex-nowrap sm:gap-8">
            {images.map((image, index) => (
              <motion.div
                key={image.id}
                variants={imageVariants}
                initial="initial"
                animate="animate"
                custom={index}
                whileHover={imageVariants.hover(index)}
                transition={{
                  duration: 0.6,
                  delay: 1.0 + index * 0.1,
                  type: "spring",
                  stiffness: 100,
                }}
              >
                <ImageCard {...image} />
              </motion.div>
            ))}
          </div>

          {/* Pagination */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.5 }}
            className="absolute bottom-8 flex items-center justify-center gap-2 sm:bottom-24"
          >
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ width: 0 }}
                animate={{ width: i === 1 ? "8rem" : "4rem" }}
                transition={{ duration: 0.8, delay: 1.6 + i * 0.1 }}
                className={`h-2 rounded-full ${i === 1 ? "bg-pink-600" : "bg-pink-300"}`}
              />
            ))}
          </motion.div>
        </motion.div>

        {/* Logo Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.8 }}
          className="mt-12 grid grid-cols-2 gap-4 text-gray-500 sm:flex sm:flex-wrap sm:justify-center sm:gap-8"
        >
          {AI_PLATFORMS.map((logo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.4,
                delay: 2.0 + index * 0.1,
                type: "spring",
                stiffness: 120,
              }}
              whileHover={{
                scale: 1.1,
                transition: { duration: 0.2 },
              }}
            >
              <LogoItem {...logo} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
});

HeroSection.displayName = "HeroSection";

export default HeroSection;
