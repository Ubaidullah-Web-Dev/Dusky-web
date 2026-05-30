import React from "react";
import { RootData, ConfigCategory, ConfigDetail } from "@/types";

interface ConfigsTabProps {
  data: RootData;
}

export const ConfigsTab: React.FC<ConfigsTabProps> = ({ data }) => {
  const configs = data.configs || {};
  const categories = configs.categories || [];

  return (
    <div className="space-y-8 font-mono text-xs md:text-sm animate-fadeIn">
      {/* Intro Header */}
      <div className="border-b border-neutral-800 pb-4 mb-6">
        <h2 className="text-xl sm:text-2xl font-bold font-sans text-white">
          {configs.title}
        </h2>
        <p className="text-neutral-400 text-xs mt-1 leading-relaxed">
          {configs.description}
        </p>
      </div>

      {/* Flat Tables of Configuration Breakdown */}
      <div className="space-y-6">
        {categories.map((category: ConfigCategory) => (
          <div key={category.id} className="space-y-2">
            <h3 className="text-xs sm:text-sm font-bold text-white font-sans border-l-2 border-emerald-500 pl-2">
              {category.title} <span className="text-neutral-500 text-[10px] sm:text-xs font-normal font-mono block sm:inline mt-0.5 sm:mt-0">({category.summary})</span>
            </h3>
            
            <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
              <table className="plain-table responsive-table">
                <thead>
                  <tr>
                    <th style={{width: "30%"}}>Setting / Path</th>
                    <th style={{width: "70%"}}>Operational Details</th>
                  </tr>
                </thead>
                <tbody>
                  {category.details.map((detail: ConfigDetail, dIdx: number) => (
                    <tr key={dIdx}>
                      <td data-label="Setting" className="font-semibold text-neutral-300">{detail.key}</td>
                      <td data-label="Details" className="text-neutral-400">{detail.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
