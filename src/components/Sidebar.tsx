import React, { useState } from "react";
import { RootData, NavigationItem, QuickStat } from "@/types";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  data: RootData;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, data }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = data.navigation || [];
  const quickStats = data.overview?.quickStats || [];
  const sidebarSpecs = data.overview?.sidebarSpecs || {};

  return (
    <>
      {/* Mobile Top Header (Minimal flat header) */}
      <header className="md:hidden sticky top-0 z-50 flex items-center justify-between px-4 py-2 bg-[#141416] border-b border-[#21262d]">
        <div className="flex items-center gap-2">
          <div className="border border-neutral-700 bg-black px-1.5 py-0.5 text-xs font-mono font-bold text-white uppercase tracking-tighter">
            Dusky
          </div>
          <span className="text-[10px] text-neutral-400 font-mono">
            {data.brand.version}
          </span>
        </div>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="px-2 py-1 text-xs font-mono border border-neutral-700 bg-neutral-900 text-neutral-300 hover:text-white cursor-pointer"
        >
          {mobileOpen ? "[Close]" : "[Menu]"}
        </button>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-black/90" onClick={() => setMobileOpen(false)}>
          <aside 
            className="w-64 h-full bg-[#141416] border-r border-[#21262d] p-6 flex flex-col justify-between overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="border border-neutral-700 bg-black px-2 py-0.5 text-sm font-mono font-bold text-white uppercase tracking-tighter">
                  Dusky
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="text-xs font-mono text-neutral-400 hover:text-white"
                >
                  [x]
                </button>
              </div>

              {/* Navigation Items */}
              <nav className="flex flex-col space-y-1.5">
                {navItems.map((item: NavigationItem) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileOpen(false);
                    }}
                    className={`w-full text-left font-mono text-sm py-1 px-2 border-l-2 cursor-pointer ${
                      activeTab === item.id
                        ? "border-emerald-500 text-white font-bold bg-neutral-900"
                        : "border-transparent text-[#58a6ff] hover:underline"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>

            <div className="mt-8 pt-4 border-t border-[#21262d] text-[10px] font-mono text-neutral-500">
              <p>{sidebarSpecs.licenseText}</p>
            </div>
          </aside>
        </div>
      )}

      {/* Desktop Persistent Left Sidebar (Styled exactly like 7-Zip site) */}
      <aside className="hidden md:flex flex-col w-64 h-screen fixed left-0 top-0 bg-[#141416] border-r border-[#21262d] p-6 overflow-y-auto shrink-0 justify-between select-none">
        <div>
          {/* Logo Brand Header (7-Zip styled block logo) */}
          <div className="border-2 border-neutral-700 bg-black p-3 text-center mb-6">
            <div className="font-mono font-black text-3xl tracking-tighter text-white">DUSKY</div>
            <div className="font-mono text-[9px] text-neutral-400 tracking-widest mt-0.5 uppercase">WM Config</div>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col space-y-1">
            {navItems.map((item: NavigationItem) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full text-left font-mono text-xs py-1 px-2 border-l-2 cursor-pointer ${
                    isActive
                      ? "border-emerald-500 text-white font-bold bg-neutral-950"
                      : "border-transparent text-[#58a6ff] hover:underline"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <hr className="border-[#21262d] my-4" />

          {/* Specifications (similar to languages list in 7-zip) */}
          <div>
            <span className="font-mono text-[10px] font-bold text-neutral-400 uppercase tracking-wider block mb-2">
              System Specs
            </span>
            <div className="space-y-1.5 font-mono text-[11px]">
              {quickStats.map((stat: QuickStat, idx: number) => (
                <div key={idx} className="flex justify-between border-b border-neutral-900 pb-0.5">
                  <span className="text-neutral-500">{stat.label}:</span>
                  <span className="text-neutral-300 font-semibold truncate max-w-[130px]" title={stat.value}>
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <hr className="border-[#21262d] my-4" />

          {/* License footnote */}
          <div className="font-mono text-[10px] text-neutral-500 leading-normal space-y-1">
            <span className="font-bold text-neutral-400 block uppercase mb-1">License Notice</span>
            <p className="line-clamp-4 hover:line-clamp-none transition-all duration-300">
              {sidebarSpecs.licenseText}
            </p>
          </div>
        </div>

        {/* Footnote details */}
        <div className="text-[10px] font-mono text-neutral-600 mt-6 pt-3 border-t border-neutral-900">
          <p>Version: {data.brand.version}</p>
          <p>Updated: {data.brand.updatedAt}</p>
          <p className="mt-1">© 2026 Dusky Project</p>
        </div>
      </aside>
    </>
  );
};
