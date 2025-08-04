import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaBehance,
  FaPaperPlane,
} from "react-icons/fa";
import { Link } from "react-router-dom";

interface FooterSectionProps {
  title: string;
  children: React.ReactNode;
}

const FooterSection = ({ title, children }: FooterSectionProps) => (
  <div className="space-y-4">
    <h3 className="text-lg font-medium text-indigo-700">{title}</h3>
    <nav className="flex flex-col space-y-2">{children}</nav>
  </div>
);

interface SocialIconProps {
  href: string;
  ariaLabel: string;
  children: React.ReactNode;
}

const SocialIcon = ({ href, ariaLabel, children }: SocialIconProps) => (
  <a
    href={href}
    aria-label={ariaLabel}
    className="rounded-full p-2 text-indigo-700 shadow-lg transition-colors hover:text-indigo-900 focus:ring-2 focus:ring-indigo-700 focus:outline-none"
  >
    {children}
  </a>
);

export default function Footer() {
  const socials = [
    { icon: <FaFacebook size={20} />, label: "Facebook" },
    { icon: <FaBehance size={20} />, label: "Behance" },
    { icon: <FaInstagram size={20} />, label: "Instagram" },
    { icon: <FaTwitter size={20} />, label: "Twitter" },
  ];

  return (
    <footer className="text-dark bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Section */}
          <div className="space-y-6 md:col-span-2">
            <Link to="/" className="inline-block">
              <h2 className="cursor-pointer text-3xl font-bold transition-colors hover:text-indigo-700">
                AI Gen
              </h2>
            </Link>
            <p className="max-w-xs text-gray-600">
              Connect With Us To Explore AI-Driven Creativity. Follow Our
              Journey, Get Updates, And Join Our Vibrant Community.
            </p>
          </div>

          {/* Menu Section */}
          <FooterSection title="Menu">
            {["Home", "About", "Portfolio"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-gray-600 transition-colors hover:text-indigo-700"
              >
                {item}
              </a>
            ))}
          </FooterSection>

          {/* Resources Section */}
          <FooterSection title="Resources">
            {["Articles", "Videos", "Blog"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-gray-600 transition-colors hover:text-indigo-700"
              >
                {item}
              </a>
            ))}
          </FooterSection>

          {/* Contact Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-indigo-700">Contact</h3>
            <div className="flex flex-col space-y-2">
              {["+78549 4371 00", "+8801791761330", "helloaigen@gmail.com"].map(
                (contact) => (
                  <a
                    key={contact}
                    href={
                      contact.includes("@")
                        ? `mailto:${contact}`
                        : `tel:${contact}`
                    }
                    className="text-gray-600 transition-colors hover:text-indigo-700"
                  >
                    {contact}
                  </a>
                )
              )}
            </div>
          </div>
        </div>

        {/* Newsletter & Social Section */}
        <div className="mt-12 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="relative flex max-w-md flex-1">
            <input
              type="email"
              placeholder="Enter your email"
              aria-label="Subscribe to newsletter"
              className="w-full rounded-full bg-white/80 px-6 py-3 pr-16 shadow-sm focus:ring-2 focus:ring-indigo-700 focus:outline-none"
            />
            <button className="absolute top-2 right-2 rounded-full bg-[#ff3366] p-2 text-white transition-opacity hover:opacity-90 focus:ring-2 focus:ring-white focus:outline-none">
              <FaPaperPlane size={16} />
            </button>
          </div>

          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <p className="text-gray-600">Follow us on:</p>
            <div className="flex gap-4">
              {socials.map((social) => (
                <SocialIcon
                  key={social.label}
                  href="#"
                  ariaLabel={social.label}
                >
                  {social.icon}
                </SocialIcon>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="mt-12 flex flex-col items-center justify-between border-t border-gray-100 pt-6 md:flex-row">
          <p className="text-sm text-gray-500">
            ©2024 Aigen. All rights reserved
          </p>
          <div className="mt-4 flex gap-6 md:mt-0">
            {["Privacy Policy", "Terms and Condition"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-sm text-gray-500 transition-colors hover:text-indigo-700"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
