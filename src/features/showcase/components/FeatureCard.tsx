import { motion } from "framer-motion";

interface FeatureCardProps {
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  icon: Icon,
  title,
  description,
}) => (
  <motion.article
    whileHover={{
      y: -10,
      scale: 1.02,
      transition: { duration: 0.3 },
    }}
    className="relative flex flex-col rounded-3xl bg-white p-6 pt-16 text-left shadow-lg transition-shadow duration-300 hover:shadow-xl sm:p-8"
  >
    <motion.div
      whileHover={{
        scale: 1.1,
        rotate: 5,
        transition: { duration: 0.3 },
      }}
      className="absolute -top-6 left-6 z-10 rounded-lg border-2 border-white bg-transparent p-2"
    >
      <div className="bg-primary rounded-lg p-2 shadow-lg">
        <Icon className="text-2xl text-white" />
      </div>
    </motion.div>
    <motion.h4
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="text-xl font-semibold capitalize sm:text-2xl"
    >
      {title}
    </motion.h4>
    <motion.p
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="text-gray-500"
    >
      {description}
    </motion.p>
  </motion.article>
);

export default FeatureCard;
