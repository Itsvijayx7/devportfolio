import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { personalInfo } from '../../data/personalInfo';

export default function InteractiveCodeWindow() {
  const tabs = personalInfo.heroCodeTabs;
  const [activeTabId, setActiveTabId] = useState(tabs[0].id);
  const [copied, setCopied] = useState(false);

  const activeTab = tabs.find((t) => t.id === activeTabId) || tabs[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeTab.lines.join('\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[#0E0E0E] text-[#F5F0E8] shadow-2xl overflow-hidden">
      {/* Window Chrome & File Tabs */}
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[#141414] px-3.5 py-2.5">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#C5A46D]/75" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#A6A19A]/45" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#F5F0E8]/30" />
        </div>

        <div
          className="flex items-center gap-1 overflow-x-auto no-scrollbar"
          role="tablist"
          aria-label="Developer profile code snippets"
        >
          {tabs.map((tab) => {
            const selected = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTabId(tab.id)}
                className={`px-2.5 py-1 rounded-md font-mono text-[11px] whitespace-nowrap transition-colors cursor-pointer focus-ring ${
                  selected
                    ? 'bg-[#C5A46D]/18 text-[#DFCFAF] border border-[#C5A46D]/40'
                    : 'text-[#A6A19A] hover:text-[#F5F0E8] hover:bg-white/5'
                }`}
              >
                {tab.filename}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code snippet"
          title="Copy code snippet"
          className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-mono text-[11px] text-[#A6A19A] hover:text-[#F5F0E8] hover:bg-white/10 transition-colors shrink-0 cursor-pointer focus-ring"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#C5A46D]" />
              <span className="hidden sm:inline text-[#DFCFAF]">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code Lines */}
      <div className="p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto">
        <pre className="m-0">
          <code>
            {activeTab.lines.map((line, index) => (
              <div key={`${activeTab.id}-${index}`} className="flex items-start gap-4">
                <span className="select-none text-[#78736C] w-5 text-right shrink-0">
                  {index + 1}
                </span>
                <span className="text-[#F5F0E8]/90 whitespace-pre">
                  {line.includes(':') ? (
                    <>
                      <span className="text-[#C5A46D]">{line.split(':')[0]}:</span>
                      <span className="text-[#E6DEC8]">{line.slice(line.indexOf(':') + 1)}</span>
                    </>
                  ) : (
                    line
                  )}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
