import React, { useState } from "react";
import { 
  Target, Calendar, Award, CheckCircle, ShieldAlert, Plus, Trash2, Edit3, Circle, CheckCircle2
} from "lucide-react";
import { Goal } from "../types";

interface GoalsTabProps {
  goals: Goal[];
  onUpdateGoal: (updated: Goal) => void;
  onAddGoal: (goal: Omit<Goal, "id">) => void;
  onDeleteGoal: (id: string) => void;
}

export const GoalsTab: React.FC<GoalsTabProps> = ({
  goals,
  onUpdateGoal,
  onAddGoal,
  onDeleteGoal
}) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<Goal["category"]>("Trading");
  const [targetValue, setTargetValue] = useState("");
  const [currentValue, setCurrentValue] = useState("");
  const [deadline, setDeadline] = useState("Day 30");
  const [priority, setPriority] = useState<Goal["priority"]>("High");
  const [status, setStatus] = useState<Goal["status"]>("In Progress");
  const [milestonesInput, setMilestonesInput] = useState("");
  const [showForm, setShowForm] = useState(false);

  // Edit states
  const [editingGoalId, setEditingGoalId] = useState<string | null>(null);
  const [editProgress, setEditProgress] = useState(50);

  const handleMilestoneToggle = (goal: Goal, index: number) => {
    const updatedMilestones = [...goal.milestones];
    // We can represent checkmark inside milestone string or prepend [x] / [ ] 
    // Wait, let's keep it simple: we can toggle milestones by updating progress percent as well or just toggle milestone visual completion
    const isCompleted = updatedMilestones[index].startsWith("✓ ");
    if (isCompleted) {
      updatedMilestones[index] = updatedMilestones[index].substring(2);
    } else {
      updatedMilestones[index] = "✓ " + updatedMilestones[index];
    }
    
    // Auto-calculate progress percentage based on completed milestones
    const completedCount = updatedMilestones.filter(m => m.startsWith("✓ ")).length;
    const progressPercent = Math.round((completedCount / updatedMilestones.length) * 100);

    const updated = { 
      ...goal, 
      milestones: updatedMilestones,
      progressPercent,
      status: (progressPercent === 100 ? "Completed" as const : "In Progress" as const)
    };
    onUpdateGoal(updated);
  };

  const handleProgressSliderChange = (goal: Goal, newPercent: number) => {
    const updated = { 
      ...goal, 
      progressPercent: newPercent,
      status: (newPercent === 100 ? "Completed" as const : (newPercent === 0 ? "Not Started" as const : "In Progress" as const))
    };
    onUpdateGoal(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedMilestones = milestonesInput
      .split("\n")
      .map(m => m.trim())
      .filter(m => m.length > 0);

    onAddGoal({
      title,
      description,
      category,
      targetValue,
      currentValue,
      progressPercent: 0,
      deadline,
      priority,
      status: "Not Started",
      milestones: parsedMilestones
    });

    setTitle("");
    setDescription("");
    setTargetValue("");
    setCurrentValue("");
    setMilestonesInput("");
    setShowForm(false);
  };

  return (
    <div id="goals-matrix-container" className="space-y-6">
      
      {/* Title */}
      <div className="flex justify-between items-center">
        <div>
          <h4 className="text-base font-display font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <Target size={16} className="text-[#a855f7]" /> Transformation Target Identity (Day 0 Goals)
          </h4>
          <p className="text-xs text-gray-400 mt-0.5">Define your target benchmarks and milestones. Review progress routinely.</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold py-2 px-3.5 rounded-lg flex items-center gap-1.5 text-xs font-display transition cursor-pointer"
        >
          <Plus size={14} /> {showForm ? "Hide Form" : "Establish New Goal"}
        </button>
      </div>

      {/* Goal Add Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-[#121214] border border-[#27272a] p-5 rounded-2xl shadow-xl space-y-4">
          <h3 className="text-xs font-display font-bold uppercase tracking-wider text-cyan-400">Establish Target Day 0 Goal</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1 md:col-span-2">
              <label className="text-[10px] text-[#71717a] font-mono">GOAL TITLE</label>
              <input 
                type="text" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Flawless funded account passing..."
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2.5 rounded-lg text-white"
                required
              />
            </div>
            
            <div className="space-y-1">
              <label className="text-[10px] text-[#71717a] font-mono">CATEGORY</label>
              <select 
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2.5 rounded-lg text-white h-[38px]"
              >
                <option value="Trading">Trading</option>
                <option value="Fitness">Fitness</option>
                <option value="Content">Content</option>
                <option value="Discipline">Discipline</option>
                <option value="Financial">Financial</option>
                <option value="Personal">Personal</option>
              </select>
            </div>

            <div className="space-y-1 md:col-span-3">
              <label className="text-[10px] text-[#71717a] font-mono">TARGET BENCHMARK / STANDARD DESCRIPTION</label>
              <input 
                type="text" 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Detail what exactly constitutes meeting this transformation metric..."
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2.5 rounded-lg text-white"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-[#71717a] font-mono">TARGET VALUE</label>
              <input 
                type="text" 
                value={targetValue}
                onChange={(e) => setTargetValue(e.target.value)}
                placeholder="e.g. $100k account funded"
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2.5 rounded-lg text-white"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-[#71717a] font-mono">CURRENT VALUE</label>
              <input 
                type="text" 
                value={currentValue}
                onChange={(e) => setCurrentValue(e.target.value)}
                placeholder="e.g. Stage 1 passed"
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2.5 rounded-lg text-white"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-[#71717a] font-mono">TARGET TIMELINE DEADLINE</label>
              <input 
                type="text" 
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                placeholder="e.g. Day 30"
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2.5 rounded-lg text-white"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-[#71717a] font-mono">PRIORITY LEVEL</label>
              <select 
                value={priority}
                onChange={(e) => setPriority(e.target.value as any)}
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2.5 rounded-lg text-white h-[38px]"
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>

            <div className="space-y-1 md:col-span-3">
              <label className="text-[10px] text-[#71717a] font-mono block">MILESTONES (ONE PER LINE)</label>
              <textarea 
                rows={3}
                value={milestonesInput}
                onChange={(e) => setMilestonesInput(e.target.value)}
                placeholder="e.g.&#10;Complete 10 trades playbook&#10;Passed evaluation target&#10;First payout withdrawal..."
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2.5 rounded-lg text-white"
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-cyan-400 hover:bg-cyan-500 text-slate-950 font-bold py-2.5 px-4 rounded-lg font-display text-xs transition cursor-pointer"
          >
            Establish Day 0 Target Goal
          </button>
        </form>
      )}

      {/* Grid of Active Goals */}
      <div id="goals-bento-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {goals.map(goal => (
          <div 
            key={goal.id} 
            className="bg-[#121214] border border-[#27272a] p-5 rounded-2xl shadow-xl flex flex-col justify-between"
          >
            <div className="space-y-3">
              {/* Goal Header */}
              <div className="flex justify-between items-start gap-2">
                <div>
                  <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded uppercase ${
                    goal.category === "Trading" ? "bg-amber-950 text-amber-400" :
                    goal.category === "Fitness" ? "bg-emerald-950 text-emerald-400" :
                    "bg-cyan-950 text-cyan-400"
                  }`}>
                    {goal.category}
                  </span>
                  <h3 className="text-base font-display font-semibold text-white mt-1.5 leading-snug">{goal.title}</h3>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded uppercase ${
                    goal.priority === "High" ? "bg-red-950 text-red-400" :
                    goal.priority === "Medium" ? "bg-orange-950 text-orange-400" : "bg-blue-950 text-blue-400"
                  }`}>
                    {goal.priority}
                  </span>
                </div>
              </div>

              {/* Goal body description */}
              <p className="text-xs text-[#a1a1aa] leading-relaxed font-sans">{goal.description}</p>

              {/* Metric state */}
              <div className="bg-[#1c1c1f] p-2.5 rounded-lg border border-[#27272a] font-mono text-[10px] space-y-1">
                <div className="flex justify-between"><span className="text-[#71717a]">Target Standard:</span> <span className="text-white font-bold">{goal.targetValue}</span></div>
                <div className="flex justify-between"><span className="text-[#71717a]">Current Value:</span> <span className="text-cyan-400 font-bold">{goal.currentValue}</span></div>
                <div className="flex justify-between"><span className="text-[#71717a]">Target Deadline:</span> <span className="text-amber-400 font-bold">{goal.deadline}</span></div>
              </div>

              {/* Sparkline Progress */}
              <div className="space-y-1">
                <div className="flex justify-between items-center text-[10px] font-mono text-[#a1a1aa]">
                  <span>PROGRESS GAUGE</span>
                  <span className="text-cyan-400 font-bold">{goal.progressPercent}%</span>
                </div>
                <div className="w-full bg-[#27272a] h-2 rounded-full overflow-hidden relative">
                  <div className="bg-cyan-500 h-2 rounded-full transition-all duration-300" style={{ width: `${goal.progressPercent}%` }}></div>
                </div>
                {/* Micro slider */}
                <div className="flex items-center gap-2 pt-1">
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={goal.progressPercent}
                    onChange={(e) => handleProgressSliderChange(goal, parseInt(e.target.value))}
                    className="w-full h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                  />
                </div>
              </div>

              {/* Milestones checklists */}
              {goal.milestones.length > 0 && (
                <div className="space-y-1.5 border-t border-[#27272a] pt-3">
                  <span className="text-[9px] text-[#71717a] font-mono block uppercase">KEY MILESTONES CHECKLIST</span>
                  <div className="space-y-1">
                    {goal.milestones.map((milestone, idx) => {
                      const isCompleted = milestone.startsWith("✓ ");
                      const cleanedMilestone = isCompleted ? milestone.substring(2) : milestone;
                      return (
                        <button
                          key={idx}
                          onClick={() => handleMilestoneToggle(goal, idx)}
                          className="flex items-center space-x-1.5 text-[10px] font-mono text-left w-full hover:bg-[#27272a]/40 p-1 rounded cursor-pointer transition"
                        >
                          {isCompleted ? (
                            <CheckCircle2 size={12} className="text-cyan-400 shrink-0" />
                          ) : (
                            <Circle size={12} className="text-gray-600 shrink-0" />
                          )}
                          <span className={isCompleted ? "line-through text-[#71717a]" : "text-gray-300"}>
                            {cleanedMilestone}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

            </div>

            {/* Actions panel */}
            <div className="flex justify-between items-center border-t border-[#27272a] pt-3 mt-4">
              <span className={`text-[10px] font-mono font-semibold ${
                goal.status === "Completed" ? "text-emerald-400" : "text-cyan-400"
              }`}>
                ● {goal.status}
              </span>
              <button 
                onClick={() => onDeleteGoal(goal.id)}
                className="text-xs p-1 text-rose-400 hover:bg-rose-500/10 rounded transition cursor-pointer"
                title="Delete Target Goal"
              >
                <Trash2 size={12} />
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
