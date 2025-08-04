import { ButtonProps } from "../../types";
import { cn } from "../../utils";

const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  children,
  onClick,
  className,
  ...props
}) => {
  const baseClasses =
    "inline-flex items-center justify-center rounded-full font-bold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2";

  const variantClasses = {
    primary:
      "bg-pink-500 text-white shadow-[0_4px_6px_-1px_rgba(255,48,103,0.5)] hover:shadow-[0_10px_15px_-3px_rgba(255,48,103,0.7)] focus:ring-pink-500",
    secondary:
      "bg-white text-black hover:bg-pink-500 hover:text-white focus:ring-gray-500",
  };

  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button
      className={cn(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
