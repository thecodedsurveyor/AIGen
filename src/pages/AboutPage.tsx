import {
  FaCheck,
  FaUsers,
  FaRocket,
  FaHeart,
  FaLightbulb,
  FaShieldAlt,
} from "react-icons/fa";
import { HiSparkles } from "react-icons/hi";
import { Button } from "../components/ui";
import { AI_PLATFORMS } from "../constants";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import scientist from "../assets/scientist.jpg";
import angel from "../assets/Angel.webp";
import vampire from "../assets/vampire.webp";

const AboutPage = () => {
  useDocumentTitle("About Us - AI Gen | Revolutionizing Digital Art with AI");
  const values = [
    {
      icon: FaRocket,
      title: "Innovation",
      description:
        "We push the boundaries of AI technology to deliver cutting-edge solutions that inspire creativity.",
    },
    {
      icon: FaUsers,
      title: "Community",
      description:
        "Building a supportive community of creators and AI enthusiasts worldwide, fostering collaboration.",
    },
    {
      icon: FaHeart,
      title: "Quality",
      description:
        "Every image generated meets our high standards of artistic excellence and technical precision.",
    },
    {
      icon: FaLightbulb,
      title: "Creativity",
      description:
        "Empowering human creativity through intelligent tools that amplify artistic expression.",
    },
    {
      icon: FaShieldAlt,
      title: "Trust",
      description:
        "Building reliable, secure, and ethical AI solutions that users can depend on.",
    },
    {
      icon: HiSparkles,
      title: "Excellence",
      description:
        "Committed to delivering exceptional experiences that exceed expectations every time.",
    },
  ];

  const stats = [
    { number: "1M+", label: "Images Generated" },
    { number: "50K+", label: "Happy Users" },
    { number: "99.9%", label: "Uptime" },
    { number: "24/7", label: "Support" },
  ];

  const features = [
    "Advanced AI algorithms",
    "High-resolution outputs",
    "Multiple art styles",
    "Fast processing",
    "Commercial usage rights",
    "Priority support",
  ];

  const team = [
    {
      name: "Sarah Chen",
      role: "CEO & Co-founder",
      description:
        "Former AI researcher at Google with 10+ years in machine learning.",
    },
    {
      name: "Marcus Rodriguez",
      role: "CTO & Co-founder",
      description:
        "Expert in computer vision and neural networks, PhD from Stanford.",
    },
    {
      name: "Emily Watson",
      role: "Head of Design",
      description:
        "Award-winning designer with expertise in AI-human interaction.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="mx-auto px-4 py-12 sm:px-8 sm:py-20 lg:px-16">
        <div className="mx-auto max-w-7xl text-center">
          <h3 className="inline-block rounded-full border border-white px-6 py-2 text-sm font-semibold text-pink-500 shadow-[0_10px_20px_-4px_rgba(255,48,103,0.3)] md:text-lg">
            About Us
          </h3>
          <h1 className="my-8 bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 bg-clip-text text-4xl font-bold text-transparent sm:my-12 lg:text-7xl">
            Revolutionizing Digital Art <br /> with AI Technology
          </h1>
          <p className="mx-auto max-w-3xl text-lg text-gray-600 sm:text-xl">
            We're passionate about democratizing creativity through artificial
            intelligence. Our mission is to empower everyone to create stunning
            visual content, regardless of their artistic background.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="bg-white px-4 py-12 sm:px-8 sm:py-24 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="mb-6 text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Founded in 2023, AI Gen started with a simple vision: make
                  professional-quality image generation accessible to everyone.
                  Our team of AI researchers, artists, and engineers came
                  together to bridge the gap between technology and creativity.
                </p>
                <p>
                  Today, we're proud to serve over 50,000 creators worldwide,
                  from individual artists to large enterprises, helping them
                  bring their imagination to life through the power of
                  artificial intelligence.
                </p>
                <p>
                  We believe that AI should augment human creativity, not
                  replace it. That's why our tools are designed to be intuitive,
                  powerful, and inspiring.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src={scientist}
                alt="Our team working"
                className="rounded-2xl shadow-2xl"
                loading="lazy"
              />
              <div className="absolute -right-6 -bottom-6 rounded-xl bg-pink-500 p-4 text-white shadow-lg">
                <FaRocket className="text-2xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="px-4 py-12 sm:px-8 sm:py-24 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
              Our Values
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-pink-500 text-white">
                  <value.icon className="text-2xl" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-gray-900">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white px-4 py-12 sm:px-8 sm:py-24 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="mb-2 text-4xl font-bold text-pink-500 sm:text-5xl">
                  {stat.number}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="px-4 py-12 sm:px-8 sm:py-24 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="inline-block rounded-full border border-white px-6 py-2 text-sm font-semibold text-pink-500 shadow-[0_10px_20px_-4px_rgba(255,48,103,0.3)]">
              Our Values
            </span>
            <h2 className="mt-6 text-3xl font-bold text-gray-900 sm:text-4xl">
              What Drives Us Forward
            </h2>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => (
              <div
                key={index}
                className="group rounded-3xl border-2 border-white bg-white p-8 shadow-[0_10px_20px_-4px_rgba(255,48,103,0.1)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_-4px_rgba(255,48,103,0.2)]"
              >
                <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-pink-500 to-red-500 text-white">
                  <value.icon className="h-8 w-8" />
                </div>
                <h3 className="mb-4 text-xl font-bold text-gray-900">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-white px-4 py-12 sm:px-8 sm:py-24 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="inline-block rounded-full border border-white px-6 py-2 text-sm font-semibold text-pink-500 shadow-[0_10px_20px_-4px_rgba(255,48,103,0.3)]">
              Our Team
            </span>
            <h2 className="mt-6 text-3xl font-bold text-gray-900 sm:text-4xl">
              Meet the Innovators
            </h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <div className="mx-auto mb-6 h-32 w-32 rounded-full bg-gradient-to-r from-purple-600 to-pink-500"></div>
                <h3 className="mb-2 text-xl font-bold text-gray-900">
                  {member.name}
                </h3>
                <p className="mb-4 font-semibold text-pink-500">
                  {member.role}
                </p>
                <p className="text-gray-600">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-12 sm:px-8 sm:py-24 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="grid grid-cols-2 gap-4">
              <img
                src={angel}
                alt="AI Generated Art"
                className="rounded-2xl shadow-lg"
                loading="lazy"
              />
              <img
                src={vampire}
                alt="AI Generated Art"
                className="rounded-2xl shadow-lg"
                loading="lazy"
              />
            </div>
            <div>
              <span className="inline-block rounded-full border border-white px-6 py-2 text-sm font-semibold text-pink-500 shadow-[0_10px_20px_-4px_rgba(255,48,103,0.3)]">
                Features
              </span>
              <h2 className="mt-6 mb-6 text-3xl font-bold text-gray-900 sm:text-4xl">
                Why Choose AI Gen?
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <div className="mr-3 flex h-6 w-6 items-center justify-center rounded-full bg-green-100">
                      <FaCheck className="h-3 w-3 text-green-600" />
                    </div>
                    <span className="text-gray-600">{feature}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Button variant="primary">Start Creating Today</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Logos */}
      <section className="bg-white px-4 py-12 sm:px-8 sm:py-24 lg:px-16">
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="mb-12 text-2xl font-bold text-gray-900 sm:text-3xl">
            Powered by Leading AI Technologies
          </h2>
          <div className="grid grid-cols-2 gap-8 text-gray-500 sm:grid-cols-5">
            {AI_PLATFORMS.map((platform, index) => (
              <div key={index} className="flex flex-col items-center">
                <platform.icon className="mb-2 h-12 w-12" />
                <span className="text-sm">{platform.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-12 sm:px-8 sm:py-20 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-3xl bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 p-8 text-center text-white sm:p-12">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
              Ready to Join Our Community?
            </h2>
            <p className="mb-8 text-lg opacity-90">
              Start creating amazing AI-generated images today and become part
              of our growing community of creators.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button
                variant="secondary"
                className="bg-white text-pink-500 hover:bg-gray-100"
              >
                Get Started Free
              </Button>
              <Button
                variant="secondary"
                className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-pink-500"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
