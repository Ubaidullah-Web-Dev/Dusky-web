import React, { useState } from "react";
import { RootData, InstallTab, StepItem } from "@/types";

interface InstallationTabProps {
  data: RootData;
}

export const InstallationTab: React.FC<InstallationTabProps> = ({ data }) => {
  const installation = data.installation || {};
  const installTabs = installation.tabs || [];
  
  const [activeSubTab, setActiveSubTab] = useState(installTabs[0]?.id || "iso-install");
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const activeWizard = installTabs.find((t: InstallTab) => t.id === activeSubTab) || installTabs[0];

  const handleCopyCommand = (command: string, idx: number) => {
    navigator.clipboard.writeText(command);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="space-y-8 font-mono text-xs md:text-sm animate-fadeIn">
      {/* Intro Header */}
      <div className="border-b border-neutral-800 pb-4 mb-6">
        <h2 className="text-xl sm:text-2xl font-bold font-sans text-white">
          {installation.title}
        </h2>
        <p className="text-neutral-400 text-xs mt-1 leading-relaxed">
          {installation.description}
        </p>
      </div>

      {/* Toggle selector tabs (Styled exactly like flat tab bars) */}
      <div className="flex flex-wrap border-b border-[#21262d] gap-1">
        {installTabs.map((tab: InstallTab) => {
          const isActive = tab.id === activeSubTab;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id)}
              className={`px-2 sm:px-4 py-1.5 text-[10px] sm:text-xs font-mono font-bold border-t border-x cursor-pointer ${
                isActive
                  ? "bg-[#0d0d0f] border-[#21262d] text-white -mb-[1px]"
                  : "bg-[#141416] border-transparent text-[#58a6ff] hover:underline"
              }`}
            >
              {tab.name}
            </button>
          );
        })}
      </div>

      {/* Steps List */}
      <div className="space-y-6">
        {activeWizard.steps.map((step: StepItem, idx: number) => (
          <div 
            key={idx} 
            className="space-y-2 border-b border-neutral-900 pb-6 last:border-b-0"
          >
            {/* Step header */}
            <h3 className="text-sm font-bold text-white font-sans">
              Step {step.step}: {step.title}
            </h3>
            
            {/* Step details */}
            <p className="text-neutral-400 text-xs leading-relaxed max-w-2xl font-sans">
              {step.description}
            </p>

            {/* Command snippet box */}
            {step.command && (
              <div className="border border-neutral-800 bg-[#111113] max-w-3xl">
                {/* Header */}
                <div className="px-3 py-1 bg-[#1a1a1f] border-b border-neutral-800 flex justify-between items-center gap-2 text-[10px]">
                  <span className="text-neutral-500 font-mono hidden sm:inline">Console Command Interface:</span>
                  <span className="text-neutral-500 font-mono sm:hidden">Command:</span>
                  <button
                    onClick={() => handleCopyCommand(step.command, idx)}
                    className="text-[#58a6ff] hover:underline cursor-pointer font-bold font-mono"
                  >
                    {copiedIndex === idx ? "Copied" : "Copy Command"}
                  </button>
                </div>
                {/* Snippet body */}
                <div className="p-3 bg-black font-mono text-xs text-neutral-350 select-all overflow-x-auto code-block">
                  <span className="text-neutral-600 mr-2">$</span>{step.command}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Troubleshooting Alert Box */}
      <div className="border border-neutral-800 bg-[#111113] p-4 max-w-3xl space-y-1">
        <h4 className="text-xs font-bold text-white font-sans uppercase">
          Important Post-Installation Notice:
        </h4>
        <p className="text-[11px] text-neutral-450 leading-relaxed">
          Ensure Secure Boot mode is set to &apos;Disabled&apos; in UEFI settings before booting the live ISO USB drive. 
          For manual installation on Arch, confirm your base system includes a running sound daemon (like PipeWire/WirePlumber) to enable all built-in scripts to route audio channels properly.
        </p>
      </div>
    </div>
  );
};
