import React, { useState } from "react";
import { RootData, ScriptItem, KeybindingItem } from "@/types";

interface UserscriptsTabProps {
  data: RootData;
}

export const UserscriptsTab: React.FC<UserscriptsTabProps> = ({ data }) => {
  const userscripts = data.userscripts || {};
  const scripts = userscripts.scripts || [];
  const keybindings = userscripts.keybindings || [];

  const [expandedScripts, setExpandedScripts] = useState<Record<string, boolean>>({});
  const [copiedScript, setCopiedScript] = useState<string | null>(null);

  const toggleScript = (name: string) => {
    setExpandedScripts(prev => ({
      ...prev,
      [name]: !prev[name]
    }));
  };

  const handleCopyCode = (snippet: string, name: string) => {
    navigator.clipboard.writeText(snippet);
    setCopiedScript(name);
    setTimeout(() => setCopiedScript(null), 2000);
  };

  return (
    <div className="space-y-8 font-mono text-xs md:text-sm animate-fadeIn">
      {/* Intro Header */}
      <div className="border-b border-neutral-800 pb-4 mb-6">
        <h2 className="text-xl sm:text-2xl font-bold font-sans text-white">
          {userscripts.title}
        </h2>
        <p className="text-neutral-400 text-xs mt-1 leading-relaxed">
          {userscripts.description}
        </p>
      </div>

      {/* Userscripts — Card layout on mobile, table on desktop */}
      <div className="space-y-2">
        <h3 className="text-xs font-bold text-white font-sans uppercase tracking-wider">
          Automation Userscripts (`~/user_scripts`):
        </h3>
        
        {/* Desktop table view */}
        <div className="hidden sm:block overflow-x-auto">
          <table className="plain-table">
            <thead>
              <tr>
                <th style={{width: "22%"}}>Script Name</th>
                <th style={{width: "22%"}}>System Path</th>
                <th style={{width: "16%"}}>Keybind</th>
                <th style={{width: "40%"}}>Function / Purpose</th>
              </tr>
            </thead>
            <tbody>
              {scripts.map((script: ScriptItem, idx: number) => {
                const isExpanded = !!expandedScripts[script.name];
                return (
                  <React.Fragment key={idx}>
                    <tr>
                      <td className="font-semibold text-neutral-300">
                        <button 
                          onClick={() => toggleScript(script.name)} 
                          className="retro-link text-left font-bold cursor-pointer"
                        >
                          {script.name} {isExpanded ? "[-]" : "[+]"}
                        </button>
                      </td>
                      <td className="text-neutral-500 font-mono text-[10px]">
                        {script.path}
                      </td>
                      <td className="text-neutral-300 font-semibold font-mono">
                        {script.shortcut}
                      </td>
                      <td className="text-neutral-400 font-sans">
                        {script.purpose}
                      </td>
                    </tr>
                    {isExpanded && (
                      <tr>
                        <td colSpan={4} className="bg-black/30 p-3 border border-neutral-800">
                          <div className="flex justify-between items-center mb-1 text-[10px]">
                            <span className="text-neutral-500 font-mono">Shell Script Execution Snippet:</span>
                            <button 
                              onClick={() => handleCopyCode(script.snippet, script.name)} 
                              className="text-[#58a6ff] hover:underline cursor-pointer font-semibold font-mono"
                            >
                              {copiedScript === script.name ? "Copied" : "Copy Snippet"}
                            </button>
                          </div>
                          <pre className="p-2 border border-neutral-900 bg-neutral-950 font-mono text-[10px] text-cyan-400 overflow-x-auto code-block">
                            <code>{script.snippet}</code>
                          </pre>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile card view */}
        <div className="sm:hidden space-y-3">
          {scripts.map((script: ScriptItem, idx: number) => {
            const isExpanded = !!expandedScripts[script.name];
            return (
              <div key={idx} className="border border-[#30363d] bg-[#111113]">
                <div className="p-3 space-y-1.5">
                  <button 
                    onClick={() => toggleScript(script.name)} 
                    className="retro-link text-left font-bold cursor-pointer text-[11px] block"
                  >
                    {script.name} {isExpanded ? "[-]" : "[+]"}
                  </button>
                  <div className="text-[10px] text-neutral-500 break-all">{script.path}</div>
                  <div className="flex justify-between items-center gap-2 mt-1">
                    <span className="text-[10px] font-bold text-neutral-300 bg-neutral-900 px-1.5 py-0.5 border border-neutral-800">
                      {script.shortcut}
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-400 font-sans leading-relaxed mt-1">
                    {script.purpose}
                  </p>
                </div>
                {isExpanded && (
                  <div className="border-t border-neutral-800 p-3 bg-black/30">
                    <div className="flex justify-between items-center mb-1 text-[10px]">
                      <span className="text-neutral-500">Snippet:</span>
                      <button 
                        onClick={() => handleCopyCode(script.snippet, script.name)} 
                        className="text-[#58a6ff] hover:underline cursor-pointer font-semibold font-mono text-[10px]"
                      >
                        {copiedScript === script.name ? "Copied" : "Copy"}
                      </button>
                    </div>
                    <pre className="p-2 border border-neutral-900 bg-neutral-950 font-mono text-[10px] text-cyan-400 code-block">
                      <code>{script.snippet}</code>
                    </pre>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Keybindings Table */}
      <div className="space-y-2 pt-2">
        <h3 className="text-xs font-bold text-white font-sans uppercase tracking-wider">
          Primary Keybindings Shortcut List:
        </h3>

        <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
          <table className="plain-table responsive-table">
            <thead>
              <tr>
                <th style={{width: "35%"}}>Keyboard Shortcut Keys</th>
                <th style={{width: "65%"}}>Composite Action Description</th>
              </tr>
            </thead>
            <tbody>
              {keybindings.map((bind: KeybindingItem, idx: number) => (
                <tr key={idx}>
                  <td data-label="Keys" className="font-semibold text-neutral-300 font-mono">
                    {bind.keys}
                  </td>
                  <td data-label="Action" className="text-neutral-400 font-sans">
                    {bind.action}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
