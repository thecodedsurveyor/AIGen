import { FaAngleRight } from "react-icons/fa";
import { Button } from "../../../components/ui";
import vampire from "../../../assets/vampire.webp";
import witch from "../../../assets/Witch.webp";
import scientist from "../../../assets/scientist.jpg";

interface PortfolioImage {
  id: string;
  src: string;
  alt: string;
  colSpan: string;
}

const PortfolioSection = () => {
  const portfolioImages: PortfolioImage[] = [
    { id: "1", src: vampire, alt: "Vampire", colSpan: "col-span-2" },
    { id: "2", src: scientist, alt: "Scientist", colSpan: "col-span-3" },
    { id: "3", src: witch, alt: "Witch", colSpan: "col-span-2" },
  ];

  return (
    <section className="bg-white px-4 py-12 sm:px-8 sm:py-24 lg:px-16">
      <div className="mx-auto max-w-7xl">
        {/* Header Section */}
        <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <span className="w-fit rounded-full border border-white px-6 py-2 font-semibold text-pink-500 shadow-[0_10px_20px_-4px_rgba(255,48,103,0.3)]">
            Our Portfolio
          </span>

          <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-8 lg:gap-12">
            <h2 className="bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 bg-clip-text text-4xl font-bold text-transparent capitalize sm:text-5xl lg:text-6xl">
              AI Images
            </h2>
            <p className="text-gray-500 capitalize md:max-w-xs">
              Showcase stunning AI-Generated images, crafted uniquely for you.
            </p>
            <Button variant="primary">
              View All
              <FaAngleRight className="ml-2" />
            </Button>
          </div>
        </div>

        {/* Images Grid */}
        <div className="rounded-t-lg border-t-2 border-gray-200 p-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-7 md:gap-8">
            {portfolioImages.map((image) => (
              <div
                key={image.id}
                className={`group overflow-hidden rounded-lg transition-all duration-300 hover:scale-105 hover:border-pink-500 ${image.colSpan}`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-72 w-full object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
