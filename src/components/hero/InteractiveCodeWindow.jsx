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
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[#0D0E13] text-zinc-100 shadow-2xl overflow-hidden">
      {/* Window Chrome & File Tabs */}
      <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#14161E] px-3.5 py-2.5">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>

        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar" role="tablist" aria-label="Code snippets">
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
                    ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-400/30'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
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
          className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-mono text-[11px] text-zinc-400 hover:text-zinc-100 hover:bg-white/10 transition-colors shrink-0 cursor-pointer focus-ring"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span className="hidden sm:inline text-emerald-300">Copied</span>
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
                <span className="select-none text-zinc-600 w-5 text-right shrink-0">
                  {index + 1}
                </span>
                <span className="text-zinc-200 whitespace-pre">
                  {line.includes(':') ? (
                    <>
                      <span className="text-indigo-300">{line.split(':')[0]}:</span>
                      <span className="text-cyan-200">{line.slice(line.indexOf(':') + 1)}</span>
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
