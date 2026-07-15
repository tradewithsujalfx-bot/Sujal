import React, { useState } from "react";
import { 
  Dumbbell, Scale, Activity, Flame, Heart, Ruler, Sparkles, Plus, Trash2, Calendar
} from "lucide-react";
import { FitnessLog } from "../types";

interface FitnessTabProps {
  fitnessLogs: FitnessLog[];
  onAddFitness: (log: Omit<FitnessLog, "id">) => void;
  onDeleteFitness: (id: string) => void;
}

export const FitnessTab: React.FC<FitnessTabProps> = ({
  fitnessLogs,
  onAddFitness,
  onDeleteFitness
}) => {
  const [weight, setWeight] = useState(88.0);
  const [bodyFat, setBodyFat] = useState(16.2);
  const [chest, setChest] = useState(110.5);
  const [waist, setWaist] = useState(89.5);
  const [arms, setArms] = useState(40.0);
  const [legs, setLegs] = useState(59.5);
  const [shoulders, setShoulders] = useState(126.0);
  const [workoutName, setWorkoutName] = useState("Push A");
  const [setsReps, setSetsReps] = useState("Bench Press 4x10, Overhead Press 3x8");
  const [cardio, setCardio] = useState(25);
  const [steps, setSteps] = useState(12000);
  const [showForm, setShowForm] = useState(false);

  // Chronological sorting (Day 86 first)
  const chronoLogs = [...fitnessLogs].sort((a, b) => b.dayNumber - a.dayNumber);
  const latestLog = chronoLogs[chronoLogs.length - 1]; // latest logged day chronologically (e.g. Day 75)
  const initialLog = chronoLogs[0]; // first logged day chronologically (e.g. Day 86)

  // Calculations
  const weightChange = (latestLog && initialLog) ? Math.round((latestLog.weightKg - initialLog.weightKg) * 10) / 10 : 0;
  const bfChange = (latestLog && initialLog) ? Math.round((latestLog.bodyFatPercent - initialLog.bodyFatPercent) * 10) / 10 : 0;
  const waistChange = (latestLog && initialLog) ? Math.round((latestLog.waistCm - initialLog.waistCm) * 10) / 10 : 0;
  
  const totalWorkouts = fitnessLogs.filter(f => f.workoutName && f.workoutName !== "Rest Day" && f.workoutName !== "Skipped").length;
  const avgCardio = fitnessLogs.length > 0 
    ? Math.round(fitnessLogs.reduce((sum, f) => sum + f.cardioMinutes, 0) / fitnessLogs.length) 
    : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddFitness({
      date: new Date().toISOString().split("T")[0],
      dayNumber: 75,
      weightKg: weight,
      bodyFatPercent: bodyFat,
      chestCm: chest,
      waistCm: waist,
      armsCm: arms,
      legsCm: legs,
      shouldersCm: shoulders,
      workoutName,
      setsReps,
      cardioMinutes: cardio,
      steps
    });

    setWorkoutName("");
    setSetsReps("");
    setShowForm(false);
  };

  return (
    <div id="fitness-recomposition-container" className="space-y-6">
      
      {/* Bio-metric Recomp HUD */}
      <div id="fitness-stats-hud" className="grid grid-cols-2 md:grid-cols-5 gap-4">
        
        <div className="bg-[#121214] border border-[#27272a] p-4 rounded-xl shadow relative overflow-hidden">
          <span className="text-[10px] text-[#71717a] font-mono block">INITIAL WEIGHT (D86)</span>
          <h3 className="text-xl font-display font-semibold text-gray-300 mt-1">{initialLog ? `${initialLog.weightKg} kg` : "—"}</h3>
          <p className="text-xs text-[#a1a1aa] mt-1 font-mono">Current: {latestLog ? `${latestLog.weightKg} kg` : "—"}</p>
        </div>

        <div className="bg-[#121214] border border-[#27272a] p-4 rounded-xl shadow relative overflow-hidden">
          <span className="text-[10px] text-[#71717a] font-mono block">TOTAL WEIGHT LOST</span>
          <h3 className={`text-2xl font-display font-bold mt-1 ${weightChange <= 0 ? "text-emerald-400" : "text-rose-400"}`}>
            {weightChange <= 0 ? `${weightChange} kg` : `+${weightChange} kg`}
          </h3>
          <p className="text-xs text-[#a1a1aa] mt-1 font-mono">Dynamic bio-recomp delta</p>
        </div>

        <div className="bg-[#121214] border border-[#27272a] p-4 rounded-xl shadow relative overflow-hidden">
          <span className="text-[10px] text-[#71717a] font-mono block">BODY FAT DELTA</span>
          <h3 className={`text-2xl font-display font-bold mt-1 ${bfChange <= 0 ? "text-emerald-400" : "text-rose-400"}`}>
            {bfChange <= 0 ? `${bfChange}%` : `+${bfChange}%`}
          </h3>
          <p className="text-xs text-[#a1a1aa] mt-1 font-mono">Initial: {initialLog ? `${initialLog.bodyFatPercent}%` : "—"}</p>
        </div>

        <div className="bg-[#121214] border border-[#27272a] p-4 rounded-xl shadow relative overflow-hidden">
          <span className="text-[10px] text-[#71717a] font-mono block">WAIST LINE DELTA</span>
          <h3 className={`text-2xl font-display font-bold mt-1 ${waistChange <= 0 ? "text-emerald-400" : "text-rose-400"}`}>
            {waistChange <= 0 ? `${waistChange} cm` : `+${waistChange} cm`}
          </h3>
          <p className="text-xs text-[#a1a1aa] mt-1 font-mono">Initial: {initialLog ? `${initialLog.waistCm} cm` : "—"}</p>
        </div>

        <div className="bg-[#121214] border border-[#27272a] p-4 rounded-xl shadow relative overflow-hidden">
          <span className="text-[10px] text-[#71717a] font-mono block">TOTAL GYM SESSIONS</span>
          <h3 className="text-2xl font-display font-bold text-cyan-400 mt-1">{totalWorkouts} sessions</h3>
          <p className="text-xs text-[#a1a1aa] mt-1 font-mono">Avg cardio: {avgCardio} mins</p>
        </div>

      </div>

      <div className="flex justify-between items-center">
        <div>
          <h4 className="text-base font-display font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <Dumbbell size={16} className="text-[#10b981]" /> Physical Recomposition &amp; Workout Journal
          </h4>
          <p className="text-xs text-[#a1a1aa] mt-0.5">Tracking physical bio-metrics maintains absolute execution accountability.</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold py-2 px-3.5 rounded-lg flex items-center gap-1.5 text-xs font-display transition cursor-pointer"
        >
          <Plus size={14} /> {showForm ? "Hide Check-in Form" : "Log Bio Check-in"}
        </button>
      </div>

      {/* Add Fitness Log Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-[#121214] border border-[#27272a] p-5 rounded-2xl shadow-xl space-y-4">
          <h3 className="text-xs font-display font-bold uppercase tracking-wider text-cyan-400">Log Daily Biometric &amp; Training Metrics</h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] text-[#71717a] font-mono">WEIGHT (KG)</label>
              <input 
                type="number" 
                step="0.1"
                value={weight}
                onChange={(e) => setWeight(parseFloat(e.target.value) || 0)}
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                required
              />
            </div>
            
            <div className="space-y-1">
              <label className="text-[10px] text-[#71717a] font-mono">BODY FAT %</label>
              <input 
                type="number" 
                step="0.1"
                value={bodyFat}
                onChange={(e) => setBodyFat(parseFloat(e.target.value) || 0)}
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-[#71717a] font-mono">CHEST CIRCUMFERENCE (CM)</label>
              <input 
                type="number" 
                step="0.1"
                value={chest}
                onChange={(e) => setChest(parseFloat(e.target.value) || 0)}
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-[#71717a] font-mono">WAIST CIRCUMFERENCE (CM)</label>
              <input 
                type="number" 
                step="0.1"
                value={waist}
                onChange={(e) => setWaist(parseFloat(e.target.value) || 0)}
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-[#71717a] font-mono">ARMS (CM)</label>
              <input 
                type="number" 
                step="0.1"
                value={arms}
                onChange={(e) => setArms(parseFloat(e.target.value) || 0)}
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-[#71717a] font-mono">LEGS (CM)</label>
              <input 
                type="number" 
                step="0.1"
                value={legs}
                onChange={(e) => setLegs(parseFloat(e.target.value) || 0)}
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-[#71717a] font-mono">SHOULDERS (CM)</label>
              <input 
                type="number" 
                step="0.1"
                value={shoulders}
                onChange={(e) => setShoulders(parseFloat(e.target.value) || 0)}
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-[#71717a] font-mono">STEPS</label>
              <input 
                type="number" 
                value={steps}
                onChange={(e) => setSteps(parseInt(e.target.value) || 0)}
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] text-[#71717a] font-mono">WORKOUT ROUTINE NAME</label>
              <input 
                type="text" 
                placeholder="e.g. Pull B (Upper Back Focus)"
                value={workoutName}
                onChange={(e) => setWorkoutName(e.target.value)}
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                required
              />
            </div>
            <div className="space-y-1 md:col-span-2">
              <label className="text-[10px] text-[#71717a] font-mono">SETS &amp; REPS INTEL</label>
              <input 
                type="text" 
                placeholder="e.g. Barbell Rows 4x10 @80kg, Lat Pulldowns 3x12..."
                value={setsReps}
                onChange={(e) => setSetsReps(e.target.value)}
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                required
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-cyan-400 hover:bg-cyan-500 text-slate-950 font-bold py-2.5 px-4 rounded-lg font-display text-xs transition cursor-pointer"
          >
            Commit Biometric &amp; Workout Check-in
          </button>
        </form>
      )}

      {/* Grid of history logs and current measurement cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Current Body Measurements Circumferences */}
        <div className="bg-[#121214] border border-[#27272a] p-5 rounded-2xl shadow-xl flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-display font-bold uppercase tracking-wider text-cyan-400 mb-4 flex items-center gap-1.5">
              <Ruler size={14} /> Circumference Tape Stats (Current)
            </h4>
            {latestLog ? (
              <div className="space-y-3 font-mono text-xs">
                <div className="flex justify-between items-center p-2 bg-[#1c1c1f] border border-[#27272a] rounded-lg">
                  <span className="text-[#a1a1aa]">Chest Width</span>
                  <span className="text-white font-bold">{latestLog.chestCm} cm</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-[#1c1c1f] border border-[#27272a] rounded-lg">
                  <span className="text-[#a1a1aa]">Waist Line</span>
                  <span className="text-white font-bold">{latestLog.waistCm} cm</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-[#1c1c1f] border border-[#27272a] rounded-lg">
                  <span className="text-[#a1a1aa]">Bicep / Arm Peak</span>
                  <span className="text-white font-bold">{latestLog.armsCm} cm</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-[#1c1c1f] border border-[#27272a] rounded-lg">
                  <span className="text-[#a1a1aa]">Quads / Legs Width</span>
                  <span className="text-white font-bold">{latestLog.legsCm} cm</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-[#1c1c1f] border border-[#27272a] rounded-lg">
                  <span className="text-[#a1a1aa]">Shoulders Girdle</span>
                  <span className="text-white font-bold">{latestLog.shouldersCm} cm</span>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-xs font-mono text-[#71717a]">No measurements logged.</div>
            )}
          </div>
          <div className="border-t border-[#27272a] pt-3 mt-4 text-[10px] font-mono text-[#71717a]">
            *Compared against initial measurements to compute recomp dynamics.
          </div>
        </div>

        {/* Workout History Log Ledger */}
        <div className="bg-[#121214] border border-[#27272a] p-5 rounded-2xl shadow-xl lg:col-span-2 flex flex-col h-[400px]">
          <h4 className="text-xs font-display font-bold uppercase tracking-wider text-white mb-3">
            Training &amp; Physical Bio-metric Log
          </h4>

          <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
            {fitnessLogs.map(log => (
              <div 
                key={log.id} 
                className="p-3 bg-[#1c1c1f]/50 border border-[#27272a] rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-3 hover:bg-[#1c1c1f] transition"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-display font-bold text-white uppercase">{log.workoutName || "Rest Day"}</span>
                    <span className="text-[9px] font-mono text-[#71717a] bg-[#27272a] px-1.5 py-0.5 rounded uppercase">D{log.dayNumber}</span>
                    <span className="text-[9px] font-mono text-[#71717a] bg-[#27272a] px-1.5 py-0.5 rounded uppercase">{log.date}</span>
                  </div>
                  <p className="text-xs text-[#a1a1aa] font-mono truncate">{log.setsReps || "Active stretching & recovery focus"}</p>
                </div>

                <div className="flex items-center gap-4 shrink-0 w-full md:w-auto justify-between md:justify-end border-t border-[#27272a] md:border-t-0 pt-2 md:pt-0">
                  <div className="text-right font-mono text-xs">
                    <div className="text-cyan-400 font-bold">{log.weightKg} kg</div>
                    <div className="text-[9px] text-[#71717a]">{log.bodyFatPercent}% BF</div>
                  </div>

                  <button 
                    onClick={() => onDeleteFitness(log.id)}
                    className="p-1.5 bg-[#27272a] text-rose-400 rounded-lg hover:bg-rose-500/10 transition cursor-pointer shrink-0"
                    title="Delete Fitness Entry"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>

              </div>
            ))}
            {fitnessLogs.length === 0 && (
              <div className="text-center py-20 text-xs font-mono text-[#71717a]">No biometrics logged yet. Click Log Bio Check-in above to start.</div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
