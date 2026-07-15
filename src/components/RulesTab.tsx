import React, { useState } from "react";
import { 
  ShieldAlert, Settings, Sparkles, Scale, Info, Plus, Trash2, Edit3, CheckSquare
} from "lucide-react";
import { CategoryWeights, RulePenalty } from "../types";

interface RulesTabProps {
  weights: CategoryWeights;
  rules: RulePenalty[];
  onUpdateWeights: (updated: CategoryWeights) => void;
  onUpdateRules: (updated: RulePenalty[]) => void;
  onAddRule: (rule: Omit<RulePenalty, "id">) => void;
  onDeleteRule: (id: string) => void;
}

export const RulesTab: React.FC<RulesTabProps> = ({
  weights,
  rules,
  onUpdateWeights,
  onUpdateRules,
  onAddRule,
  onDeleteRule
}) => {
  const [tradingWeight, setTradingWeight] = useState(weights.trading);
  const [contentWeight, setContentWeight] = useState(weights.content);
  const [fitnessWeight, setFitnessWeight] = useState(weights.fitness);
  const [learningWeight, setLearningWeight] = useState(weights.learning);
  const [disciplineWeight, setDisciplineWeight] = useState(weights.discipline);

  // Rule creation fields
  const [ruleName, setRuleName] = useState("");
  const [ruleDesc, setRuleDesc] = useState("");
  const [rulePenalty, setRulePenalty] = useState(10);
  const [showAddRuleForm, setShowAddRuleForm] = useState(false);

  const handleWeightSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const sum = tradingWeight + contentWeight + fitnessWeight + learningWeight + disciplineWeight;
    if (sum !== 100) {
      alert(`Weights must sum to exactly 100%. Currently they sum to ${sum}%. Please adjust.`);
      return;
    }
    
    onUpdateWeights({
      trading: tradingWeight,
      content: contentWeight,
      fitness: fitnessWeight,
      learning: learningWeight,
      discipline: disciplineWeight
    });
    alert("Algorithm category weights successfully updated! Daily scores have been recalculated.");
  };

  const handleRuleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddRule({
      name: ruleName,
      description: ruleDesc,
      pointsDeducted: Math.abs(rulePenalty)
    });
    setRuleName("");
    setRuleDesc("");
    setShowAddRuleForm(false);
  };

  return (
    <div id="rules-penalties-container" className="space-y-6">
      
      {/* HUD Info */}
      <div className="bg-[#121214] border border-[#27272a] p-4 rounded-xl flex items-start space-x-3 shadow-lg">
        <Info size={18} className="text-cyan-400 shrink-0 mt-0.5" />
        <div className="text-xs space-y-1">
          <p className="font-semibold text-white">Automated CEO Scoring Algorithm</p>
          <p className="text-[#a1a1aa] leading-relaxed">Your Daily Score is computed in real-time as a weighted average of execution metrics, minus any rule violation point deductions. This forces numerical alignment of your daily habits to the high-leverage business metrics of Trading, Content Creation, and Fitness.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Category Weight configuration card */}
        <div className="bg-[#121214] border border-[#27272a] p-5 rounded-2xl shadow-xl flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-display font-bold uppercase tracking-wider text-cyan-400 mb-2 flex items-center gap-1.5">
              <Scale size={14} /> Category Scoring weights
            </h3>
            <p className="text-xs text-[#71717a] mb-4">Weights must sum to exactly 100%. Adjust sliders dynamically.</p>

            <form onSubmit={handleWeightSubmit} className="space-y-4">
              
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-gray-300">Trading Performance (Base)</span>
                  <span className="text-cyan-400 font-bold">{tradingWeight}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={tradingWeight}
                  onChange={(e) => setTradingWeight(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-gray-300">Content Engine Pipeline</span>
                  <span className="text-cyan-400 font-bold">{contentWeight}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={contentWeight}
                  onChange={(e) => setContentWeight(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-gray-300">Fitness Recomposition &amp; Macros</span>
                  <span className="text-cyan-400 font-bold">{fitnessWeight}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={fitnessWeight}
                  onChange={(e) => setFitnessWeight(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-gray-300">Learning &amp; Personal Development</span>
                  <span className="text-cyan-400 font-bold">{learningWeight}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={learningWeight}
                  onChange={(e) => setLearningWeight(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-gray-300">General Discipline &amp; Screen Hygiene</span>
                  <span className="text-cyan-400 font-bold">{disciplineWeight}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={disciplineWeight}
                  onChange={(e) => setDisciplineWeight(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                />
              </div>

              {/* Total display */}
              <div className="p-2.5 bg-[#1c1c1f] border border-[#27272a] rounded-lg flex justify-between items-center text-xs font-mono">
                <span className="text-[#71717a]">Current Aggregation sum:</span>
                <span className={`font-bold ${tradingWeight + contentWeight + fitnessWeight + learningWeight + disciplineWeight === 100 ? "text-emerald-400" : "text-rose-400"}`}>
                  {tradingWeight + contentWeight + fitnessWeight + learningWeight + disciplineWeight}%
                </span>
              </div>

              <button 
                type="submit"
                className="w-full bg-cyan-400 hover:bg-cyan-500 text-slate-950 font-bold py-2 px-4 rounded-lg font-display text-xs transition cursor-pointer"
              >
                Save Scoring Parameters
              </button>

            </form>

          </div>
        </div>

        {/* Penalty Board */}
        <div className="bg-[#121214] border border-[#27272a] p-5 rounded-2xl shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-display font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                <ShieldAlert size={14} /> Rule Violation Point Penalty Rules
              </h3>
              <button 
                onClick={() => setShowAddRuleForm(!showAddRuleForm)}
                className="text-[10px] bg-red-950 text-red-400 border border-red-800 py-1 px-2 rounded hover:bg-red-900 transition cursor-pointer"
              >
                {showAddRuleForm ? "Cancel" : "Add Custom Rule"}
              </button>
            </div>

            {showAddRuleForm && (
              <form onSubmit={handleRuleAddSubmit} className="bg-[#1c1c1f] border border-[#27272a] p-4 rounded-xl space-y-3 mb-4">
                <div className="space-y-1">
                  <label className="text-[9px] text-[#71717a] font-mono">RULE NAME</label>
                  <input 
                    type="text" 
                    value={ruleName}
                    onChange={(e) => setRuleName(e.target.value)}
                    placeholder="e.g. No Eating Junk Food"
                    className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] text-[#71717a] font-mono">DESCRIPTION / STANDARD</label>
                  <input 
                    type="text" 
                    value={ruleDesc}
                    onChange={(e) => setRuleDesc(e.target.value)}
                    placeholder="e.g. Breaking macros with fast food meal..."
                    className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] text-[#71717a] font-mono">POINT PENALTY DEDUCTION</label>
                  <input 
                    type="number" 
                    value={rulePenalty}
                    onChange={(e) => setRulePenalty(parseInt(e.target.value) || 10)}
                    className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                    required
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-1.5 px-3 rounded-lg text-xs font-display transition cursor-pointer"
                >
                  Commit Custom Rule
                </button>
              </form>
            )}

            {/* List of active penalties */}
            <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
              {rules.map(rule => (
                <div 
                  key={rule.id} 
                  className="p-3 bg-[#1c1c1f]/50 border border-[#27272a] rounded-xl flex justify-between items-center"
                >
                  <div>
                    <span className="text-xs font-semibold text-white block">{rule.name}</span>
                    <span className="text-[10px] text-[#a1a1aa] mt-0.5 block">{rule.description}</span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0 ml-4">
                    <span className="text-xs font-mono font-bold text-red-400 bg-red-950/40 border border-red-900/30 px-2 py-0.5 rounded">
                      -{rule.pointsDeducted} pts
                    </span>
                    <button 
                      onClick={() => onDeleteRule(rule.id)}
                      className="p-1 text-[#71717a] hover:text-rose-400 transition cursor-pointer"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
