import React from "react";
import { RootData } from "@/types";

interface FooterProps {
  data: RootData;
}

export const Footer: React.FC<FooterProps> = ({ data }) => {
  const footer = data.footer;

  return (
    <footer className="py-8 text-center space-y-2 font-mono text-[11px] text-neutral-500">
      <div className="flex justify-center gap-4">
        <a 
          href={data.brand.gitHubUrl} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="retro-link"
        >
          GitHub
        </a>
        <span>|</span>
        <span>Version {data.brand.version}</span>
        <span>|</span>
        <span>{data.brand.license}</span>
      </div>

      <div className="space-y-1">
        <p className="text-neutral-400">
          {footer.copyright}
        </p>
        <p className="text-neutral-600 text-[10px] leading-relaxed max-w-lg mx-auto">
          {footer.subText}
        </p>
      </div>
    </footer>
  );
};
