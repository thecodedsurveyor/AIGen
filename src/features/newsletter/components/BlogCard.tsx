import { MdArrowOutward } from "react-icons/md";

interface BlogCardProps {
  title: string;
  description: string;
  href: string;
}

const BlogCard: React.FC<BlogCardProps> = ({ title, description, href }) => (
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

export default BlogCard;
