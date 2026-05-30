import React from "react";
import Link from "next/link";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "accent" | "outline";
  size?: "sm" | "md" | "lg";
  href?: string;
  icon?: React.ReactNode;
  external?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  href,
  icon,
  external,
  className = "",
  ...props
}) => {
  const baseClasses =
    "inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black cursor-pointer select-none gap-2";
  
  const sizeClasses = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4.5 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };

  const variantClasses = {
    primary:
      "bg-primary hover:bg-primary-hover text-white font-semibold glow-border-violet focus:ring-primary shadow-[0_0_15px_rgba(139,92,246,0.2)]",
    secondary:
      "bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border border-neutral-700 focus:ring-neutral-500",
    accent:
      "bg-accent hover:bg-accent-hover text-neutral-950 font-semibold focus:ring-accent shadow-[0_0_15px_rgba(16,185,129,0.2)]",
    outline:
      "bg-transparent border border-neutral-700 hover:border-neutral-500 text-neutral-300 hover:text-white focus:ring-neutral-500",
  };

  const combinedClasses = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          className={combinedClasses}
          target="_blank"
          rel="noopener noreferrer"
        >
          {icon && <span className="w-4 h-4 flex items-center justify-center">{icon}</span>}
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={combinedClasses}>
        {icon && <span className="w-4 h-4 flex items-center justify-center">{icon}</span>}
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {icon && <span className="w-4 h-4 flex items-center justify-center">{icon}</span>}
      {children}
    </button>
  );
};
