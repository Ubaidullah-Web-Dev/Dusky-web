"use client";

import React, { useState } from "react";
import data from "@/data/data.json";
import { Sidebar } from "@/components/Sidebar";
import { OverviewTab } from "@/components/tabs/OverviewTab";
import { DownloadsTab } from "@/components/tabs/DownloadsTab";
import { FeaturesTab } from "@/components/tabs/FeaturesTab";
import { ConfigsTab } from "@/components/tabs/ConfigsTab";
import { UserscriptsTab } from "@/components/tabs/UserscriptsTab";
import { ShowcaseTab } from "@/components/tabs/ShowcaseTab";
import { InstallationTab } from "@/components/tabs/InstallationTab";
import { Footer } from "@/components/Footer";

export default function Home() {
  const [activeTab, setActiveTab] = useState<string>("overview");

  const renderTabContent = () => {
    switch (activeTab) {
      case "overview":
        return <OverviewTab data={data} setActiveTab={setActiveTab} />;
      case "downloads":
        return <DownloadsTab data={data} />;
      case "features":
        return <FeaturesTab data={data} />;
      case "configs":
        return <ConfigsTab data={data} />;
      case "userscripts":
        return <UserscriptsTab data={data} />;
      case "showcase":
        return <ShowcaseTab data={data} />;
      case "installation":
        return <InstallationTab data={data} />;
      default:
        return <OverviewTab data={data} setActiveTab={setActiveTab} />;
    }
  };

  const changelog = data.overview?.sidebarSpecs?.changelog || [];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#0d0d0f] text-[#c9d1d9]">
      {/* Left Navigation Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} data={data} />

      {/* Main Container Area */}
      <div className="flex-1 md:ml-64 flex flex-row justify-between min-w-0">
        {/* Middle Main Content Column */}
        <main className="flex-1 max-w-4xl px-4 py-6 md:px-10 md:py-10 flex flex-col justify-between">
          <div className="w-full">
            {renderTabContent()}
          </div>
          
          <div className="w-full mt-12 pt-4 border-t border-neutral-900">
            <Footer data={data} />
          </div>
        </main>

        {/* Right Sidebar: Release Changelog boxes in 7-zip theme */}
        <aside className="hidden lg:block w-72 shrink-0 py-10 pr-6 space-y-4 select-none">
          {changelog.map((log, idx) => (
            <div key={idx} className="border border-[#4d2929] bg-[#140f11]">
              <div className="bg-[#382025] border-b border-[#4d2929] px-3 py-1.5 flex justify-between items-center text-xs font-mono font-bold text-[#f4d5d9]">
                <span>Dusky {log.version}</span>
                <span>{log.date}</span>
              </div>
              <div className="p-3 text-[11px] font-mono text-neutral-400 leading-relaxed">
                {log.details}
              </div>
            </div>
          ))}
          
          {/* Quick links box */}
          <div className="border border-[#21262d] bg-[#111113]">
            <div className="bg-[#1f242c] border-b border-[#21262d] px-3 py-1.5 text-xs font-mono font-bold text-[#c9d1d9]">
              Dusky Quick Links
            </div>
            <div className="p-3 text-[11px] font-mono space-y-2">
              <div>
                <a href={data.brand.gitHubUrl} className="retro-link" target="_blank" rel="noopener noreferrer">
                  GitHub Repository
                </a>
              </div>
              <div>
                <button onClick={() => setActiveTab("downloads")} className="retro-link text-left">
                  Config Downloads
                </button>
              </div>
              <div>
                <button onClick={() => setActiveTab("installation")} className="retro-link text-left">
                  Setup Instructions
                </button>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
