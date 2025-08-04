import { FaAngleRight } from "react-icons/fa";
import BlogCard from "./BlogCard";
import { NewsletterForm, Checkbox } from "./NewsletterForm";

const NewsletterSection = () => {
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

export default NewsletterSection;
