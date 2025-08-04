import {
  FaRocket,
  FaPalette,
  FaCode,
  FaMobile,
  FaCloud,
  FaChartLine,
} from "react-icons/fa";
import { HiSparkles, HiLightBulb, HiCog } from "react-icons/hi";
import { Button } from "../components/ui";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const ServicesPage = () => {
  useDocumentTitle("Our Services - AI Gen | AI Solutions for Every Need");
  const services = [
    {
      icon: FaPalette,
      title: "AI Image Generation",
      description:
        "Create stunning, unique images using advanced AI algorithms. Perfect for marketing, social media, and creative projects.",
      features: [
        "Custom prompts",
        "Multiple styles",
        "High resolution",
        "Commercial use",
      ],
    },
    {
      icon: FaCode,
      title: "AI Development",
      description:
        "Build custom AI solutions tailored to your business needs. From chatbots to recommendation systems.",
      features: [
        "Custom models",
        "API integration",
        "Scalable solutions",
        "24/7 support",
      ],
    },
    {
      icon: FaMobile,
      title: "Mobile AI Apps",
      description:
        "Develop AI-powered mobile applications that deliver intelligent experiences on iOS and Android.",
      features: [
        "Cross-platform",
        "Real-time processing",
        "Offline capabilities",
        "User-friendly UI",
      ],
    },
    {
      icon: FaCloud,
      title: "Cloud AI Services",
      description:
        "Deploy and scale your AI models in the cloud with our managed infrastructure and monitoring.",
      features: [
        "Auto-scaling",
        "Load balancing",
        "Monitoring",
        "Cost optimization",
      ],
    },
    {
      icon: FaChartLine,
      title: "AI Analytics",
      description:
        "Transform your data into actionable insights with our advanced AI analytics and reporting tools.",
      features: [
        "Predictive analytics",
        "Real-time dashboards",
        "Custom reports",
        "Data visualization",
      ],
    },
    {
      icon: FaRocket,
      title: "AI Consulting",
      description:
        "Get expert guidance on AI strategy, implementation, and optimization for your business goals.",
      features: [
        "Strategy planning",
        "Technology assessment",
        "Implementation roadmap",
        "Training & support",
      ],
    },
  ];

  const process = [
    {
      icon: HiLightBulb,
      title: "Discovery",
      description:
        "We analyze your needs and identify the best AI solutions for your goals.",
    },
    {
      icon: HiCog,
      title: "Development",
      description:
        "Our experts build and train custom AI models tailored to your requirements.",
    },
    {
      icon: HiSparkles,
      title: "Deployment",
      description:
        "We deploy your AI solution and provide ongoing support and optimization.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-8 sm:py-20 lg:px-16">
      {/* Hero Section */}
      <div className="mb-16 text-center">
        <span className="inline-block rounded-full border border-white px-6 py-2 text-sm font-semibold text-pink-500 shadow-[0_10px_20px_-4px_rgba(255,48,103,0.3)] md:text-lg">
          Our Services
        </span>
        <h1 className="my-8 bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl lg:text-6xl">
          AI Solutions for Every Need
        </h1>
        <p className="mx-auto max-w-3xl text-lg text-gray-500 sm:text-xl">
          From image generation to custom AI development, we provide
          comprehensive AI services that transform your ideas into intelligent
          solutions.
        </p>
      </div>

      {/* Services Grid */}
      <div className="mb-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <div
            key={index}
            className="group rounded-3xl border-2 border-white bg-white p-8 shadow-[0_10px_20px_-4px_rgba(255,48,103,0.1)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_-4px_rgba(255,48,103,0.2)]"
          >
            <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-pink-500 to-red-500 text-white">
              <service.icon className="h-8 w-8" />
            </div>
            <h3 className="mb-4 text-xl font-bold text-gray-900">
              {service.title}
            </h3>
            <p className="mb-6 text-gray-600">{service.description}</p>
            <ul className="space-y-2">
              {service.features.map((feature, featureIndex) => (
                <li
                  key={featureIndex}
                  className="flex items-center text-sm text-gray-500"
                >
                  <div className="mr-2 h-1.5 w-1.5 rounded-full bg-pink-500"></div>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Process Section */}
      <div className="mb-20">
        <div className="mb-12 text-center">
          <span className="inline-block rounded-full border border-white px-6 py-2 text-sm font-semibold text-pink-500 shadow-[0_10px_20px_-4px_rgba(255,48,103,0.3)]">
            Our Process
          </span>
          <h2 className="mt-6 text-3xl font-bold text-gray-900 sm:text-4xl">
            How We Work
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {process.map((step, index) => (
            <div key={index} className="text-center">
              <div className="mx-auto mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-pink-500 text-white">
                <step.icon className="h-10 w-10" />
              </div>
              <h3 className="mb-4 text-xl font-bold text-gray-900">
                {step.title}
              </h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="rounded-3xl bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 p-8 text-center text-white sm:p-12">
        <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
          Ready to Transform Your Business?
        </h2>
        <p className="mb-8 text-lg opacity-90">
          Let's discuss how our AI services can help you achieve your goals.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Button
            variant="secondary"
            className="bg-white text-pink-500 hover:bg-gray-100"
          >
            Get Started Today
          </Button>
          <Button
            variant="secondary"
            className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-pink-500"
          >
            Schedule Consultation
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
