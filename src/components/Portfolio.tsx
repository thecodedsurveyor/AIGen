import { FaAngleRight } from "react-icons/fa";
import vampire from "../assets/vampire.webp";
import witch from "../assets/Witch.webp";
import scientist from "../assets/scientist.jpg";

const PortFolio = () => {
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
            <button
              type="button"
              className="bg-primary flex w-fit items-center justify-center rounded-full px-6 py-3 text-white transition-opacity hover:opacity-90"
            >
              View All
              <FaAngleRight className="ml-2" />
            </button>
          </div>
        </div>
        {/* Images */}
        <div className="rounded-t-lg border-t-2 border-gray-200 p-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-7 md:gap-8">
            {/* Changed to 7 columns for better control */}
            {/* First Image - 2 columns */}
            <div className="group col-span-2 overflow-hidden rounded-lg transition-all duration-300 hover:scale-105 hover:border-pink-500">
              <img
                src={vampire || "/placeholder.svg"}
                alt="Vampire"
                className="h-72 w-full object-cover"
              />
            </div>
            {/* Center Image - 3 columns for extra width */}
            <div className="group col-span-3 cursor-pointer overflow-hidden rounded-lg transition-all duration-300 hover:border-pink-500">
              {/* Removed scale-105 and added col-span-3 to make it wider without scaling */}
              <img
                src={scientist || "/placeholder.svg"}
                alt="Scientist"
                className="h-72 w-full object-cover"
              />
            </div>
            {/* Third Image - 2 columns */}
            <div className="group col-span-2 overflow-hidden rounded-lg transition-all duration-300 hover:scale-105 hover:border-pink-500">
              <img
                src={witch || "/placeholder.svg"}
                alt="Witch"
                className="h-72 w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortFolio;
