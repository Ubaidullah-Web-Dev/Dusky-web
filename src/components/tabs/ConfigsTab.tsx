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
        <h2 className="text-2xl font-bold font-sans text-white">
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
            <h3 className="text-sm font-bold text-white font-sans border-l-2 border-emerald-500 pl-2">
              {category.title} <span className="text-neutral-500 text-xs font-normal font-mono">({category.summary})</span>
            </h3>
            
            <div className="overflow-x-auto">
              <table className="plain-table">
                <thead>
                  <tr>
                    <th className="w-1/3">Setting / Path</th>
                    <th className="w-2/3">Operational Details</th>
                  </tr>
                </thead>
                <tbody>
                  {category.details.map((detail: ConfigDetail, dIdx: number) => (
                    <tr key={dIdx}>
                      <td className="font-semibold text-neutral-300">{detail.key}</td>
                      <td className="text-neutral-400">{detail.value}</td>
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
