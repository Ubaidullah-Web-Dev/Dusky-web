import React from "react";
import { RootData, QuickStat } from "@/types";

interface OverviewTabProps {
  data: RootData;
  setActiveTab: (tab: string) => void;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({ data, setActiveTab }) => {
  const overview = data.overview || {};

  return (
    <div className="space-y-6 font-mono text-xs md:text-sm animate-fadeIn">
      {/* Title */}
      <div className="text-center md:text-left border-b border-neutral-800 pb-4 mb-6">
        <h1 className="text-3xl font-bold font-sans text-white tracking-tight">
          {data.brand.name}
        </h1>
        <p className="text-neutral-400 text-xs mt-1">
          {overview.subtitle}
        </p>
      </div>

      {/* Intro Description */}
      <p className="text-neutral-300 leading-relaxed font-mono">
        <strong>{data.brand.name}</strong> is {overview.description}
      </p>

      {/* Environment Benchmarks Table */}
      <div className="space-y-2">
        <h3 className="text-sm font-bold text-white font-sans">
          Environment Benchmarks:
        </h3>
        
        <table className="plain-table responsive-table">
          <thead>
            <tr>
              <th style={{width: "40%"}}>Parameter</th>
              <th style={{width: "60%"}}>Configuration / Metric</th>
            </tr>
          </thead>
          <tbody>
            {overview.quickStats?.map((stat: QuickStat, idx: number) => (
              <tr key={idx}>
                <td data-label="Param" className="font-semibold text-neutral-300">{stat.label}</td>
                <td data-label="Value" className="text-neutral-400">{stat.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* License Section */}
      <div className="space-y-2 pt-2">
        <h2 className="text-base font-bold text-white font-sans text-center border-t border-neutral-900 pt-4">
          License
        </h2>
        <div className="text-neutral-300 space-y-3 leading-relaxed">
          <p>
            <strong>{data.brand.name}</strong> is <strong>free software</strong> with <strong>open source</strong>. The configuration files are distributed under the <strong>BSD-3</strong> license. Pre-bundled custom automation scripts are licensed under the <strong>GNU LGPL</strong>.
          </p>
          <p>
            You can use {data.brand.name} on any computer, including computers in commercial organizations. There is no requirement to register or pay fee for this setup configuration.
          </p>
        </div>
      </div>

      {/* Action Buttons (styled flat & blocky) */}
      <div className="flex flex-wrap gap-4 pt-4 border-t border-neutral-900">
        <button
          onClick={() => setActiveTab("downloads")}
          className="border border-neutral-700 hover:border-neutral-500 bg-neutral-900 hover:bg-neutral-800 text-white font-semibold py-1.5 px-4 font-mono text-xs cursor-pointer transition-colors"
        >
          Download Configs & ISOs
        </button>
        <a
          href={data.brand.gitHubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="border border-neutral-700 hover:border-neutral-500 bg-neutral-900 hover:bg-neutral-800 text-[#58a6ff] hover:underline font-semibold py-1.5 px-4 font-mono text-xs text-center cursor-pointer transition-colors"
        >
          View GitHub Repository
        </a>
      </div>
    </div>
  );
};
