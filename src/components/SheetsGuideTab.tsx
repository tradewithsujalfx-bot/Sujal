import React, { useState } from "react";
import { 
  FileSpreadsheet, Clipboard, Check, ChevronRight, Play, BookOpen, AlertCircle, Sparkles
} from "lucide-react";
import { SHEETS_GUIDE_DATA } from "../sheetsGuideData";

export const SheetsGuideTab: React.FC = () => {
  const [activeSheetIndex, setActiveSheetIndex] = useState(0);
  const [copiedFormulaIndex, setCopiedFormulaIndex] = useState<number | null>(null);

  const activeSheetSpec = SHEETS_GUIDE_DATA[activeSheetIndex];

  const handleCopyFormula = (formula: string, idx: number) => {
    navigator.clipboard.writeText(formula);
    setCopiedFormulaIndex(idx);
    setTimeout(() => {
      setCopiedFormulaIndex(null);
    }, 2000);
  };

  return (
    <div id="sheets-guide-container" className="grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-6">
      
      {/* Left Selection sidebar */}
      <div id="sheets-sidebar" className="bg-[#121214] border border-[#27272a] p-4 rounded-2xl flex flex-col h-[650px] shadow-lg">
        <div className="pb-3 border-b border-[#27272a] mb-3">
          <h4 className="text-xs font-display font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
            <BookOpen size={14} /> Sheet Blueprints
          </h4>
          <p className="text-[10px] text-[#71717a] mt-0.5">Select a sheet tab to view row layouts and copy automated formulas.</p>
        </div>

        <div className="flex-1 overflow-y-auto space-y-1 pr-1">
          {SHEETS_GUIDE_DATA.map((sheet, index) => {
            const isActive = index === activeSheetIndex;
            return (
              <button
                key={sheet.sheetName}
                onClick={() => setActiveSheetIndex(index)}
                className={`w-full text-left p-2.5 rounded-xl flex items-center justify-between border cursor-pointer transition-all ${
                  isActive 
                    ? "bg-[#1c1c1f] border-cyan-500/50 shadow-md" 
                    : "bg-[#121214] border-[#27272a] hover:bg-[#1c1c1f]"
                }`}
              >
                <div className="flex items-center space-x-2.5 min-w-0">
                  <FileSpreadsheet size={14} className={isActive ? "text-cyan-400" : "text-[#71717a]"} />
                  <span className={`text-xs font-display font-semibold truncate ${isActive ? "text-white" : "text-gray-300"}`}>
                    {sheet.sheetName}
                  </span>
                </div>
                <ChevronRight size={12} className="text-[#71717a] shrink-0" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Main content display pane */}
      <div id="sheets-guide-display" className="bg-[#121214] border border-[#27272a] p-6 rounded-2xl flex flex-col shadow-lg overflow-y-auto h-[650px]">
        {activeSheetSpec ? (
          <div className="space-y-6">
            
            {/* Active Sheet Header */}
            <div className="border-b border-[#27272a] pb-4">
              <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block">GOOGLE SHEETS CONFIGURATION PROFILE</span>
              <h3 className="text-2xl font-display font-bold text-white mt-1 flex items-center gap-2">
                <FileSpreadsheet size={24} className="text-[#D4AF37]" /> {activeSheetSpec.sheetName} Sheet
              </h3>
              <p className="text-xs text-[#a1a1aa] mt-1.5 leading-relaxed font-sans">{activeSheetSpec.role}</p>
            </div>

            {/* Layout Schema Mapping */}
            <div className="space-y-3">
              <h4 className="text-xs font-display font-bold uppercase tracking-wider text-[#D4AF37] flex items-center gap-1.5">
                <Sparkles size={14} /> Row &amp; Column Grid layout Map
              </h4>
              <div className="bg-[#1c1c1f] border border-[#27272a] p-4 rounded-xl font-mono text-xs text-gray-300 space-y-1.5">
                {activeSheetSpec.layout.map((line, i) => (
                  <div key={i} className="leading-relaxed border-b border-[#27272a]/40 pb-1 last:border-b-0">{line}</div>
                ))}
              </div>
            </div>

            {/* Formulas Checklist (Copyable) */}
            {activeSheetSpec.formulas.length > 0 && (
              <div className="space-y-3">
                <h4 className="text-xs font-display font-bold uppercase tracking-wider text-cyan-400">
                  Automated Sheets Equations &amp; Formulas
                </h4>
                
                <div className="space-y-4">
                  {activeSheetSpec.formulas.map((item, idx) => (
                    <div 
                      key={idx} 
                      className="bg-[#1c1c1f]/40 border border-[#27272a] p-4 rounded-xl space-y-2 relative group hover:border-[#71717a] transition"
                    >
                      <div className="flex justify-between items-start gap-3">
                        <div>
                          <span className="text-[10px] font-mono font-bold bg-[#27272a] text-cyan-400 px-2 py-0.5 rounded mr-2 border border-cyan-900/30">
                            Cell {item.cell}
                          </span>
                          <span className="text-xs font-display font-semibold text-white">{item.name}</span>
                        </div>
                        
                        {/* Copy trigger button */}
                        <button
                          onClick={() => handleCopyFormula(item.formula, idx)}
                          className="text-[10px] bg-cyan-950 text-cyan-400 hover:bg-cyan-900 border border-cyan-800 p-1.5 rounded flex items-center gap-1 cursor-pointer transition shrink-0"
                          title="Copy dynamic formula to clipboard"
                        >
                          {copiedFormulaIndex === idx ? (
                            <>
                              <Check size={12} className="text-emerald-400" /> Copied Formula!
                            </>
                          ) : (
                            <>
                              <Clipboard size={12} /> Copy Formula
                            </>
                          )}
                        </button>
                      </div>

                      <div className="font-mono text-[11px] bg-[#09090b] p-2.5 rounded-lg text-emerald-400 overflow-x-auto border border-[#27272a]">
                        {item.formula}
                      </div>

                      <p className="text-xs text-[#a1a1aa] font-sans leading-relaxed">{item.explanation}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Formatting & Design Rules */}
            {activeSheetSpec.formatting.length > 0 && (
              <div className="space-y-3">
                <h4 className="text-xs font-display font-bold uppercase tracking-wider text-[#a855f7]">
                  Theme Styling &amp; Conditional Formatting rules
                </h4>
                <ul className="list-disc pl-5 text-xs text-[#a1a1aa] space-y-1.5 leading-relaxed font-sans">
                  {activeSheetSpec.formatting.map((rule, i) => (
                    <li key={i}>{rule}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Chart Configurations */}
            {activeSheetSpec.charts.length > 0 && (
              <div className="space-y-3">
                <h4 className="text-xs font-display font-bold uppercase tracking-wider text-rose-400">
                  Chart Placements &amp; Data Sources
                </h4>
                <ul className="list-disc pl-5 text-xs text-[#a1a1aa] space-y-1.5 leading-relaxed font-sans">
                  {activeSheetSpec.charts.map((chart, i) => (
                    <li key={i}>{chart}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Step-by-Step Setup Guide */}
            <div className="space-y-3 border-t border-[#27272a] pt-4">
              <h4 className="text-xs font-display font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
                <Play size={12} className="text-emerald-400" /> Recreate in Google Sheets: Step-by-Step
              </h4>
              <div className="space-y-2.5">
                {activeSheetSpec.setupSteps.map((step, i) => (
                  <div key={i} className="flex items-start space-x-2.5 text-xs text-[#a1a1aa] font-sans leading-relaxed">
                    <span className="w-5 h-5 bg-[#22c55e]/10 text-emerald-400 font-bold flex items-center justify-center rounded-full shrink-0 text-[10px] mt-0.5">{i+1}</span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        ) : (
          <div className="text-center py-20 text-[#71717a] font-mono">Select a sheet profile from the sidebar to view rebuild blueprints.</div>
        )}
      </div>

    </div>
  );
};
