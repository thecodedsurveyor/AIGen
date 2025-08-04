// Global type definitions
export interface ImageData {
  id: string;
  src: string;
  alt: string;
  rotation?: string;
  top?: string;
}

export interface LogoItem {
  icon: React.ElementType;
  label: string;
}

export interface NavLink {
  name: string;
  href: string;
}

export interface ButtonProps {
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}
