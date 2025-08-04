import vampire from "../assets/vampire.webp";
import witch from "../assets/Witch.webp";
import scientist from "../assets/scientist.jpg";
import { FaPlayCircle } from "react-icons/fa";
import { LuLifeBuoy, LuShipWheel } from "react-icons/lu";
import { LiaAwardSolid } from "react-icons/lia";

interface FeatureCardProps {
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
}

const FeatureCard = ({ icon: Icon, title, description }: FeatureCardProps) => (
  <article className="relative flex flex-col rounded-3xl bg-white p-6 pt-16 text-left sm:p-8">
    <div className="absolute -top-6 left-6 z-10 rounded-lg border-2 border-white bg-transparent p-2">
      <div className="bg-primary rounded-lg p-2 shadow-lg">
        <Icon className="text-2xl text-white" />
      </div>
    </div>
    <h4 className="text-xl font-semibold capitalize sm:text-2xl">{title}</h4>
    <p className="text-gray-500">{description}</p>
  </article>
);

const Showcase = () => {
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
        <div className="flex flex-1 gap-4 sm:gap-8 md:flex-row">
          <div className="aspect-square w-1/2 overflow-hidden rounded-3xl shadow-xl sm:w-56">
            <img
              src={vampire}
              alt="AI Image 1"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="aspect-[3/4] w-1/2 overflow-hidden rounded-3xl shadow-xl sm:w-64">
            <img
              src={witch}
              alt="AI Image 2"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Content Section */}
        <div className="flex flex-1 flex-col items-start gap-4 lg:max-w-xl lg:gap-6">
          <span className="rounded-full border border-white px-6 py-2 font-semibold text-pink-500 shadow-[0_10px_20px_-4px_rgba(255,48,103,0.3)]">
            Welcome
          </span>
          <h2 className="text-2xl leading-tight font-semibold tracking-wide md:text-3xl lg:text-5xl">
            Easy Ways To Use AI Tools And Tools To Build AI.
          </h2>
          <p className="text-lg text-gray-500">
            Discover User-Friendly Platforms And Resources That Simplify AI
            Development, Making It Easier To Create And Deploy Powerful AI
            Solutions.
          </p>
          <a
            href="#"
            className="mt-4 w-full rounded-full bg-gradient-to-r from-pink-500 to-red-500 px-8 py-3 text-center font-semibold text-white shadow-lg transition-opacity hover:opacity-90 sm:px-12 md:w-auto md:text-left"
          >
            More About US
          </a>
        </div>
      </section>

      {/* Video Section */}
      <section className="mt-10 sm:mt-30">
        <div className="mx-auto flex flex-col items-center gap-6 text-center">
          <span className="rounded-full border border-white px-6 py-2 font-semibold text-pink-500 shadow-[0_10px_20px_-4px_rgba(255,48,103,0.3)]">
            Creative
          </span>
          <h2 className="bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 bg-clip-text text-2xl font-bold text-transparent capitalize sm:text-5xl md:text-6xl">
            Crafted with quality <br /> and creativity
          </h2>

          <div className="relative aspect-video w-full cursor-pointer overflow-hidden rounded-3xl shadow-lg sm:w-4/5">
            <img
              src={scientist}
              alt="Creative Video"
              className="h-full w-full object-cover object-top"
            />
            <button
              aria-label="Play video"
              className="absolute inset-0 flex items-center justify-center bg-black/20 transition-opacity hover:bg-black/30"
            >
              <div className="rounded-full bg-white/70 p-3 shadow-lg transition-transform hover:scale-110">
                <FaPlayCircle className="text-4xl text-pink-500 sm:text-5xl" />
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <div className="mt-12 flex flex-col items-center gap-8 text-center sm:gap-12 md:grid md:grid-cols-4">
        {stats.map((stat, index) => (
          <div key={index} className="flex flex-col gap-2">
            <h4 className="text-3xl font-medium sm:text-4xl">{stat.value}</h4>
            <span className="text-gray-500">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* Features Section */}
      <section className="mt-20 sm:mt-24">
        <h2 className="mb-12 text-center text-4xl font-medium capitalize sm:text-5xl">
          Create your dream <br /> with AI Tools
        </h2>

        <div className="w-full rounded-lg border-2 border-white bg-gray-50 py-16 shadow-[0_0_5px_rgba(55,235,251,0.1)] sm:p-16 md:pt-32">
          <div className="grid gap-16 md:grid-cols-3 md:gap-8">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Showcase;
