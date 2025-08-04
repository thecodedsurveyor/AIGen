import { FaPlayCircle } from "react-icons/fa";
import { LuLifeBuoy, LuShipWheel } from "react-icons/lu";
import { LiaAwardSolid } from "react-icons/lia";
import { motion } from "framer-motion";
import FeatureCard from "./FeatureCard";
import vampire from "../../../assets/vampire.webp";
import witch from "../../../assets/Witch.webp";
import scientist from "../../../assets/scientist.jpg";

const ShowcaseSection = () => {
  const features = [
    {
      icon: LuLifeBuoy,
      title: "Excellent Support",
      description:
        "Get expert support for our AI Image generator, ensuring flexibility.",
    },
    {
      icon: LiaAwardSolid,
      title: "Reliable Experts",
      description:
        "Depend on our AI image generator website powered by reliable expert.",
    },
    {
      icon: LuShipWheel,
      title: "Unique Technology",
      description:
        "Experience cutting-edge AI image generation technology innovation.",
    },
  ];

  const stats = [
    { value: "3 Days", label: "Average Saved Per Week" },
    { value: "1.2M", label: "Worldwide Clients" },
    { value: "$400K", label: "Trained AI Model" },
    { value: "300+", label: "Powerful Business Tools" },
  ];

  return (
    <main className="mx-auto w-11/12 max-w-7xl py-12 sm:py-20">
      {/* Hero Section */}
      <section className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        {/* Images Grid */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-1 gap-4 sm:gap-8 md:flex-row"
        >
          <motion.div
            whileHover={{ scale: 1.05, rotate: 2 }}
            transition={{ duration: 0.3 }}
            className="aspect-square w-1/2 overflow-hidden rounded-3xl shadow-xl sm:w-56"
          >
            <img
              src={vampire}
              alt="AI Image 1"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05, rotate: -2 }}
            transition={{ duration: 0.3 }}
            className="aspect-[3/4] w-1/2 overflow-hidden rounded-3xl shadow-xl sm:w-64"
          >
            <img
              src={witch}
              alt="AI Image 2"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </motion.div>
        </motion.div>

        {/* Content Section */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-1 flex-col items-start gap-4 lg:max-w-xl lg:gap-6"
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="rounded-full border border-white px-6 py-2 font-semibold text-pink-500 shadow-[0_10px_20px_-4px_rgba(255,48,103,0.3)]"
          >
            Welcome
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-2xl leading-tight font-semibold tracking-wide md:text-3xl lg:text-5xl"
          >
            Easy Ways To Use AI Tools And Tools To Build AI.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="text-lg text-gray-500"
          >
            Discover User-Friendly Platforms And Resources That Simplify AI
            Development, Making It Easier To Create And Deploy Powerful AI
            Solutions.
          </motion.p>
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 1.2 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#"
            className="mt-4 w-full rounded-full bg-gradient-to-r from-pink-500 to-red-500 px-8 py-3 text-center font-semibold text-white shadow-lg transition-opacity hover:opacity-90 sm:px-12 md:w-auto md:text-left"
          >
            More About US
          </motion.a>
        </motion.div>
      </section>

      {/* Video Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mt-10 sm:mt-30"
      >
        <div className="mx-auto flex flex-col items-center gap-6 text-center">
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="rounded-full border border-white px-6 py-2 font-semibold text-pink-500 shadow-[0_10px_20px_-4px_rgba(255,48,103,0.3)]"
          >
            Creative
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 bg-clip-text text-2xl font-bold text-transparent capitalize sm:text-5xl md:text-6xl"
          >
            Crafted with quality <br /> and creativity
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.8 }}
            whileHover={{ scale: 1.02 }}
            className="relative aspect-video w-full cursor-pointer overflow-hidden rounded-3xl shadow-lg sm:w-4/5"
          >
            <img
              src={scientist}
              alt="Creative Video"
              className="h-full w-full object-cover object-top"
              loading="lazy"
            />
            <button
              aria-label="Play video"
              className="absolute inset-0 flex items-center justify-center bg-black/20 transition-opacity hover:bg-black/30"
            >
              <motion.div
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                className="rounded-full bg-white/70 p-3 shadow-lg transition-transform"
              >
                <FaPlayCircle className="text-4xl text-pink-500 sm:text-5xl" />
              </motion.div>
            </button>
          </motion.div>
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mt-12 flex flex-col items-center gap-8 text-center sm:gap-12 md:grid md:grid-cols-4"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            className="flex flex-col gap-2"
          >
            <motion.h4
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: 0.6 + index * 0.1,
                type: "spring",
                stiffness: 200,
              }}
              className="text-3xl font-medium sm:text-4xl"
            >
              {stat.value}
            </motion.h4>
            <span className="text-gray-500">{stat.label}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* Features Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mt-20 sm:mt-24"
      >
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-12 text-center text-4xl font-medium capitalize sm:text-5xl"
        >
          Create your dream <br /> with AI Tools
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="w-full rounded-lg border-2 border-white bg-gray-50 py-16 shadow-[0_0_5px_rgba(55,235,251,0.1)] sm:p-16 md:pt-32"
        >
          <div className="grid gap-16 md:grid-cols-3 md:gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: 0.8 + index * 0.2,
                  type: "spring",
                  stiffness: 100,
                }}
              >
                <FeatureCard {...feature} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.section>
    </main>
  );
};

export default ShowcaseSection;
