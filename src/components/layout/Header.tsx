import { Link, useLocation } from "react-router-dom";
import { HiChevronRight, HiMenu, HiX } from "react-icons/hi";
import { NAV_LINKS, APP_CONFIG } from "../../constants";
import { useToggle } from "../../hooks";
import { Button } from "../ui";

const Header: React.FC = () => {
  const [isOpen, toggle, setIsOpen] = useToggle(false);
  const location = useLocation();

  const getActiveLinkName = () => {
    const currentPath = location.pathname;
    const activeNav = NAV_LINKS.find((link) => link.href === currentPath);
    return activeNav ? activeNav.name : "Home";
  };

  const handleMobileMenuClose = () => {
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 py-5 shadow-sm backdrop-blur-md transition-all duration-300">
      <div className="mx-auto w-[calc(100%-2rem)] max-w-7xl rounded-full border-2 border-white bg-white px-4 shadow-[0_10px_20px_-4px_rgba(255,48,103,0.3)] transition-all duration-300 sm:w-[calc(100%-4rem)] sm:px-6 lg:w-[calc(100%-12rem)] lg:px-8">
        <nav className="flex h-16 items-center justify-between py-12">
          {/* Logo */}
          <div className="flex-shrink-0 border-r-2 border-gray-100 pr-8">
            <Link to="/" className="flex items-center">
              <span className="text-3xl font-bold text-gray-900">
                {APP_CONFIG.name}
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`relative px-2 py-2 text-lg font-semibold transition-colors duration-200 ${
                    getActiveLinkName() === link.name
                      ? "text-indigo-700"
                      : "text-gray-500 hover:text-gray-900"
                  }`}
                >
                  {link.name}
                  {getActiveLinkName() === link.name && (
                    <span className="absolute bottom-0 left-0 h-0.5 w-full origin-left transform bg-indigo-700 transition-transform duration-200" />
                  )}
                </Link>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link to="/pricing" className="cursor-pointer">
              <Button
                variant="primary"
                size="lg"
                className="bg-primary cursor-pointer border border-transparent shadow-sm hover:bg-rose-600"
              >
                Get Started
                <HiChevronRight className="ml-1 h-5 w-5" />
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900 focus:outline-none"
              onClick={toggle}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <HiX className="block h-6 w-6" />
              ) : (
                <HiMenu className="block h-6 w-6" />
              )}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile menu */}
      <div
        className={`z-[60] transform transition-all duration-300 ease-in-out md:hidden ${
          isOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-4 opacity-0"
        } absolute top-full left-1/2 mt-2 w-[calc(100%-2rem)] max-w-7xl -translate-x-1/2 overflow-hidden rounded-2xl border-2 border-gray-100 bg-white shadow-2xl sm:w-[calc(100%-4rem)] lg:w-[calc(100%-12rem)]`}
      >
        <div className="space-y-1 px-2 pt-2 pb-3 sm:px-3">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={`block w-full rounded-md px-4 py-4 text-left text-lg font-semibold transition-colors duration-200 ${
                getActiveLinkName() === link.name
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
              onClick={handleMobileMenuClose}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/pricing"
            onClick={handleMobileMenuClose}
            className="cursor-pointer"
          >
            <Button
              variant="primary"
              size="lg"
              className="mt-6 w-full cursor-pointer"
            >
              Get Started
              <HiChevronRight className="ml-1 inline h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Overlay for mobile menu */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[55] bg-black/20 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </header>
  );
};

export default Header;
