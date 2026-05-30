import React from "react";

interface CardProps {
  title?: string;
  subtitle?: string;
  icon?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  icon,
  children,
  className = "",
  hoverable = true,
}) => {
  return (
    <div
      className={`glass-panel rounded-xl p-5 ${
        hoverable ? "glass-panel-hover" : ""
      } ${className}`}
    >
      {(icon || title || subtitle) && (
        <div className="flex items-start gap-4 mb-3">
          {icon && (
            <div className="p-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-primary flex items-center justify-center shrink-0">
              {icon}
            </div>
          )}
          <div className="min-w-0">
            {title && (
              <h3 className="text-base font-semibold text-white tracking-wide truncate">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="text-xs text-neutral-400 font-medium truncate">
                {subtitle}
              </p>
            )}
          </div>
        </div>
      )}
      <div className="text-sm text-neutral-300 leading-relaxed font-light">
        {children}
      </div>
    </div>
  );
};
