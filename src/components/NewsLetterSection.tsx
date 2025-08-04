import { BiSend } from "react-icons/bi";
import { FaAngleRight, FaCheck } from "react-icons/fa";
import { MdArrowOutward } from "react-icons/md";

interface BlogCardProps {
  title: string;
  description: string;
  href: string;
}

const BlogCard = ({ title, description, href }: BlogCardProps) => (
  <article className="bg-dark-400 flex flex-1 flex-col space-y-4 rounded-lg p-6 shadow-lg transition-transform hover:scale-[1.02] sm:p-8">
    <h3 className="text-2xl font-semibold text-white sm:text-3xl">{title}</h3>
    <p className="text-gray-300 capitalize">{description}</p>
    <a
      href={href}
      className="flex items-center gap-2 font-semibold text-white transition-opacity hover:opacity-80"
    >
      Learn More <MdArrowOutward className="text-xl" />
    </a>
  </article>
);

const NewsletterForm = () => (
  <div className="relative w-full max-w-xl">
    <input
      type="email"
      aria-label="Email address"
      placeholder="Enter your email address"
      className="w-full rounded-full border border-white/20 bg-white/10 px-6 py-4 text-white placeholder:text-white/70 focus:ring-2 focus:ring-white/30 focus:outline-none"
    />
    <button
      type="submit"
      className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full bg-white p-2 text-pink-500 transition-colors hover:bg-pink-100 focus:ring-2 focus:ring-white focus:outline-none"
    >
      <BiSend className="h-5 w-5" />
    </button>
  </div>
);

const Checkbox = () => (
  <div className="flex items-center gap-3">
    <div className="relative flex h-6 w-6 items-center justify-center">
      <input
        type="checkbox"
        id="privacy-policy"
        className="peer absolute h-full w-full cursor-pointer opacity-0"
      />
      <div className="h-full w-full rounded-full border-2 border-white/30 peer-checked:border-white peer-checked:bg-pink-500" />
      <FaCheck className="absolute hidden text-sm text-white peer-checked:block" />
    </div>
    <label htmlFor="privacy-policy" className="text-sm text-white/70">
      I agree to the{" "}
      <a
        href="#"
        className="font-medium text-white underline transition-opacity hover:opacity-90"
      >
        Privacy Policy
      </a>
    </label>
  </div>
);

const NewsLetterSection = () => {
  const blogPosts = [
    {
      title: "Why is the next level art called intelligent?",
      description:
        "Discover user-friendly platforms and resources that simplify AI development.",
    },
    {
      title: "The future and implications of AI generated Images",
      description:
        "The trajectory of AI generated images is poised to shape the future.",
    },
  ];

  return (
    <section className="mx-auto my-32 w-11/12 max-w-7xl py-12 sm:my-48">
      <div className="bg-primary relative rounded-[3rem]">
        {/* Blog Section */}
        <div className="bg-dark relative mx-auto w-11/12 -translate-y-32 space-y-20 rounded-3xl p-8 sm:-translate-y-48 sm:p-12">
          <header className="flex flex-col items-center gap-6 text-center">
            <span className="bg-dark-400/70 inline-block rounded-full border border-white px-6 py-2 font-semibold text-white shadow-lg">
              From Our Blog
            </span>
            <h2 className="text-4xl font-bold text-white sm:text-5xl">
              News and Articles
            </h2>
          </header>

          <div className="grid gap-8 md:grid-cols-2">
            {blogPosts.map((post, index) => (
              <BlogCard key={index} {...post} href="#" />
            ))}
          </div>

          <a
            href="#"
            className="text-primary mx-auto flex w-fit items-center gap-2 rounded-full bg-white px-8 py-4 font-medium shadow-xl transition-transform hover:scale-105"
          >
            View All Articles <FaAngleRight className="ml-2" />
          </a>
        </div>

        {/* Newsletter Section */}
        <div className="mx-auto w-11/12 space-y-12 pb-20 sm:pb-24">
          <header className="flex flex-col items-center gap-4">
            <span className="inline-block rounded-full border border-white bg-white/20 px-6 py-2 text-lg font-light text-white shadow-lg">
              Newsletter Signup
            </span>
            <h2 className="text-center text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
              Subscribe for Updates!
            </h2>
          </header>

          <div className="mx-auto flex max-w-4xl flex-col items-center gap-8 lg:flex-row lg:justify-between">
            <NewsletterForm />
            <Checkbox />
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsLetterSection;
