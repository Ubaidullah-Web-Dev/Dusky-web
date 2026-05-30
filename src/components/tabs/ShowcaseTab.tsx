import React from "react";
import { RootData, GalleryItem } from "@/types";

interface ShowcaseTabProps {
  data: RootData;
}

export const ShowcaseTab: React.FC<ShowcaseTabProps> = ({ data }) => {
  const showcase = data.showcase || {};
  const gallery = showcase.gallery || [];

  return (
    <div className="space-y-8 font-mono text-xs md:text-sm animate-fadeIn">
      {/* Intro Header */}
      <div className="border-b border-neutral-800 pb-4 mb-6">
        <h2 className="text-xl sm:text-2xl font-bold font-sans text-white">
          {showcase.title}
        </h2>
        <p className="text-neutral-400 text-xs mt-1 leading-relaxed">
          {showcase.description}
        </p>
      </div>

      {/* Grid of gallery mockups (flat simple boxes) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {gallery.map((item: GalleryItem, idx: number) => (
          <div 
            key={idx} 
            className="border border-neutral-800 bg-[#111113] p-3 sm:p-4 space-y-3 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex justify-between items-start border-b border-neutral-900 pb-2">
                <h3 className="font-bold text-white font-sans text-sm">
                  {item.title}
                </h3>
                <span className="text-[9px] font-mono text-neutral-500 bg-neutral-950 px-2 py-0.5 border border-neutral-900">
                  {item.tag}
                </span>
              </div>
              <p className="text-neutral-400 text-[11px] leading-relaxed font-sans">
                {item.description}
              </p>
            </div>

            {/* Flat placeholder box */}
            <div className="aspect-video relative w-full border border-neutral-800 bg-black flex flex-col items-center justify-center p-4">
              {/* Thin retro cross hatch or simple grid */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:16px_16px]" />
              
              <div className="relative text-center max-w-xs space-y-1 select-none">
                <span className="text-[10px] font-bold text-neutral-500 block uppercase tracking-wider">
                  Showcase Screenshot Placeholder
                </span>
                <p className="text-[10px] text-neutral-450 italic font-mono leading-tight">
                  &ldquo;{item.placeholderText}&rdquo;
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
