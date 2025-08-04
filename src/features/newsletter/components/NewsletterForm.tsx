import { BiSend } from "react-icons/bi";
import { FaCheck } from "react-icons/fa";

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

export { NewsletterForm, Checkbox };
