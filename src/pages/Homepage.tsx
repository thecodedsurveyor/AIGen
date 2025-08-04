import HeroSection from "../components/HeroSection";
import {
  PortfolioSection,
  ShowcaseSection,
  NewsletterSection,
} from "../features";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const Homepage = () => {
  useDocumentTitle("AI Gen - AI-Powered Image Generation Platform");

  return (
    <>
      <HeroSection />
      <ShowcaseSection />
      <PortfolioSection />
      <NewsletterSection />
    </>
  );
};

export default Homepage;
