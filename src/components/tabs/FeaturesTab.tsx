import React from "react";
import { RootData, FeatureItem } from "@/types";

interface FeaturesTabProps {
  data: RootData;
}

export const FeaturesTab: React.FC<FeaturesTabProps> = ({ data }) => {
  const features = data.features || {};
  const items = features.items || [];

  return (
    <div className="space-y-6 font-mono text-xs md:text-sm animate-fadeIn">
      {/* Intro Header */}
      <div className="border-b border-neutral-800 pb-4 mb-6">
        <h2 className="text-2xl font-bold font-sans text-white">
          {features.title}
        </h2>
        <p className="text-neutral-400 text-xs mt-1 leading-relaxed">
          {features.description}
        </p>
      </div>

      {/* 7-Zip style bulleted feature list */}
      <div className="space-y-3 pl-2">
        <h3 className="text-sm font-bold text-white font-sans">
          The main features of Dusky:
        </h3>
        
        <ul className="list-disc pl-5 space-y-4 text-neutral-300 leading-relaxed">
          {items.map((item: FeatureItem, idx: number) => (
            <li key={idx}>
              <strong>{item.title}</strong> — {item.description}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
