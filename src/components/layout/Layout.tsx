import { ReactNode } from "react";
import Header from "./Header";
import Footer from "../Footer";

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="relative min-h-screen bg-[#F9F3FA]">
      <Header />
      <main className="relative z-10">{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
