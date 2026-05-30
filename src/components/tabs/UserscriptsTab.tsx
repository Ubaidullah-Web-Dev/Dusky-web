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
        <h2 className="text-2xl font-bold font-sans text-white">
          {userscripts.title}
        </h2>
        <p className="text-neutral-400 text-xs mt-1 leading-relaxed">
          {userscripts.description}
        </p>
      </div>

      {/* Userscripts Table */}
      <div className="space-y-2">
        <h3 className="text-xs font-bold text-white font-sans uppercase tracking-wider">
          Automation Userscripts (`~/user_scripts`):
        </h3>
        
        <div className="overflow-x-auto">
          <table className="plain-table">
            <thead>
              <tr>
                <th className="w-1/4">Script Name</th>
                <th className="w-1/4">System Path</th>
                <th className="w-1/6">Keybind</th>
                <th className="w-1/3">Function / Purpose</th>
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
                          <pre className="p-2 border border-neutral-900 bg-neutral-950 font-mono text-[10px] text-cyan-400 overflow-x-auto whitespace-pre">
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
      </div>

      {/* Keybindings Table */}
      <div className="space-y-2 pt-2">
        <h3 className="text-xs font-bold text-white font-sans uppercase tracking-wider">
          Primary Keybindings Shortcut List:
        </h3>

        <div className="overflow-x-auto">
          <table className="plain-table">
            <thead>
              <tr>
                <th className="w-1/3">Keyboard Shortcut Keys</th>
                <th className="w-2/3">Composite Action Description</th>
              </tr>
            </thead>
            <tbody>
              {keybindings.map((bind: KeybindingItem, idx: number) => (
                <tr key={idx}>
                  <td className="font-semibold text-neutral-300 font-mono">
                    {bind.keys}
                  </td>
                  <td className="text-neutral-400 font-sans">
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
