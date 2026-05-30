import React, { useState } from "react";
import { RootData, DownloadTable } from "@/types";

interface DownloadsTabProps {
  data: RootData;
}

export const DownloadsTab: React.FC<DownloadsTabProps> = ({ data }) => {
  const downloads = data.downloads || {};
  const tables = downloads.configTables || [];
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const handleCopyChecksum = (checksum: string) => {
    navigator.clipboard.writeText(checksum);
    setCopiedText(checksum);
    setTimeout(() => setCopiedText(null), 2000);
  };

  return (
    <div className="space-y-8 font-mono text-xs md:text-sm animate-fadeIn">
      {/* Intro Header */}
      <div className="border-b border-neutral-800 pb-4 mb-6">
        <h2 className="text-2xl font-bold font-sans text-white">
          {downloads.title}
        </h2>
        <p className="text-neutral-400 text-xs mt-1 leading-relaxed">
          {downloads.description}
        </p>
      </div>

      {/* Render Config Tables */}
      {tables.map((table: DownloadTable, tableIdx: number) => {
        const isIsoTable = table.tableName.toLowerCase().includes("iso");
        
        return (
          <div key={tableIdx} className="space-y-2">
            <h3 className="text-xs font-bold text-white font-sans uppercase tracking-wider">
              {table.tableName}:
            </h3>

            <div className="overflow-x-auto">
              <table className="plain-table">
                <thead>
                  <tr>
                    {table.headers.map((header: string, idx: number) => (
                      <th key={idx}>{header}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {table.items.map((item, itemIdx: number) => (
                    <tr key={itemIdx}>
                      {/* Release Name */}
                      <td className="font-semibold text-neutral-300">
                        {item.release}
                      </td>

                      {/* Format/Type */}
                      <td className="text-neutral-400">
                        {item.type}
                      </td>

                      {/* Details */}
                      <td className="text-neutral-300">
                        {item.details}
                      </td>

                      {/* Optional Checksum for ISOs */}
                      {isIsoTable && (
                        <td className="max-w-[150px]">
                          <div className="flex items-center gap-1.5 justify-between">
                            <span className="truncate text-neutral-500 font-mono text-[10px]" title={item.checksum}>
                              {item.checksum}
                            </span>
                            <button
                              onClick={() => item.checksum && handleCopyChecksum(item.checksum)}
                              className="text-[10px] text-[#58a6ff] hover:underline cursor-pointer font-bold shrink-0 bg-neutral-900 px-1 border border-neutral-800"
                              title="Copy SHA-256"
                            >
                              {copiedText === item.checksum ? "Copied" : "Copy"}
                            </button>
                          </div>
                        </td>
                      )}

                      {/* Size */}
                      <td className="text-neutral-300">
                        {item.size}
                      </td>

                      {/* Link */}
                      <td>
                        <a 
                          href={item.url}
                          className="retro-link font-bold text-[11px]"
                        >
                          Download
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}

      {/* Verification Instructions */}
      <div className="border border-neutral-800 p-4 space-y-2 bg-[#111113]">
        <h4 className="text-xs font-bold text-white font-sans">
          Verifying Download Integrity:
        </h4>
        <p className="text-neutral-400 leading-relaxed text-[11px]">
          It is recommended to verify the checksum of the downloaded ISO build before flashing it to a bootable device. 
          To verify on a Linux terminal, run:
        </p>
        <div className="bg-black p-2 border border-neutral-900 text-neutral-300 text-xs font-mono select-all overflow-x-auto whitespace-nowrap">
          sha256sum Dusky-Arch-Live-v4.0.iso
        </div>
      </div>
    </div>
  );
};
