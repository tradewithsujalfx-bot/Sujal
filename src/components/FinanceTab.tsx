import React, { useState } from "react";
import { 
  DollarSign, TrendingUp, CreditCard, ArrowUpRight, BarChart, Plus, Trash2, ShieldCheck, Sparkles
} from "lucide-react";
import { FinanceLog } from "../types";

interface FinanceTabProps {
  financeLogs: FinanceLog[];
  onAddFinance: (log: Omit<FinanceLog, "id">) => void;
  onDeleteFinance: (id: string) => void;
}

export const FinanceTab: React.FC<FinanceTabProps> = ({
  financeLogs,
  onAddFinance,
  onDeleteFinance
}) => {
  const [income, setIncome] = useState(3800);
  const [tradingProfit, setTradingProfit] = useState(2500);
  const [expenses, setExpenses] = useState(2100);
  const [savings, setSavings] = useState(1500);
  const [investment, setInvestment] = useState(1500);
  const [netWorth, setNetWorth] = useState(45000);
  const [month, setMonth] = useState("July 2026");
  const [showForm, setShowForm] = useState(false);

  // Stats calculation
  const totalIncome = financeLogs.reduce((sum, f) => sum + f.income, 0);
  const totalTradingProfits = financeLogs.reduce((sum, f) => sum + f.tradingProfit, 0);
  const totalExpenses = financeLogs.reduce((sum, f) => sum + f.expenses, 0);
  const currentNetWorth = financeLogs.length > 0 ? financeLogs[financeLogs.length - 1].netWorth : 45000;

  // Savings rate calculation
  const totalInflows = totalIncome + totalTradingProfits;
  const totalSavingsAndInvestments = financeLogs.reduce((sum, f) => sum + f.savings + f.investment, 0);
  const avgSavingsRate = totalInflows > 0 
    ? Math.round((totalSavingsAndInvestments / totalInflows) * 100) 
    : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddFinance({
      date: new Date().toISOString().split("T")[0],
      month,
      income,
      tradingProfit,
      expenses,
      savings,
      investment,
      netWorth
    });

    setShowForm(false);
  };

  return (
    <div id="finance-ledger-container" className="space-y-6">
      
      {/* Financial Sovereign HUD */}
      <div id="finance-stats-hud" className="grid grid-cols-2 md:grid-cols-5 gap-4">
        
        <div className="bg-[#121214] border border-[#27272a] p-4 rounded-xl shadow relative overflow-hidden">
          <span className="text-[10px] text-[#71717a] font-mono block">BASE SALARY INCOME</span>
          <h3 className="text-2xl font-display font-bold text-white mt-1">${totalIncome.toLocaleString()}</h3>
          <p className="text-xs text-[#a1a1aa] mt-1 font-mono">Guaranteed cash flow</p>
        </div>

        <div className="bg-[#121214] border border-[#27272a] p-4 rounded-xl shadow relative overflow-hidden">
          <span className="text-[10px] text-[#71717a] font-mono block">TRADING CASH REVENUE</span>
          <h3 className="text-2xl font-display font-bold text-emerald-400 mt-1">${totalTradingProfits.toLocaleString()}</h3>
          <p className="text-xs text-[#a1a1aa] mt-1 font-mono">Performance surplus</p>
        </div>

        <div className="bg-[#121214] border border-[#27272a] p-4 rounded-xl shadow relative overflow-hidden">
          <span className="text-[10px] text-[#71717a] font-mono block">TOTAL EXPENSES</span>
          <h3 className="text-2xl font-display font-bold text-rose-400 mt-1">${totalExpenses.toLocaleString()}</h3>
          <p className="text-xs text-[#a1a1aa] mt-1 font-mono">Outflow footprint</p>
        </div>

        <div className="bg-[#121214] border border-[#27272a] p-4 rounded-xl shadow relative overflow-hidden">
          <span className="text-[10px] text-[#71717a] font-mono block">NET WORTH INDEX</span>
          <h3 className="text-2xl font-display font-bold text-cyan-400 mt-1">${currentNetWorth.toLocaleString()}</h3>
          <p className="text-xs text-[#a1a1aa] mt-1 font-mono">Assets - liabilities</p>
        </div>

        <div className="bg-[#121214] border border-[#27272a] p-4 rounded-xl shadow relative overflow-hidden">
          <span className="text-[10px] text-[#71717a] font-mono block">SAVINGS &amp; INVEST RATE</span>
          <h3 className="text-2xl font-display font-bold text-[#D4AF37] mt-1">{avgSavingsRate}%</h3>
          <p className="text-xs text-[#a1a1aa] mt-1 font-mono">CEO target: &ge; 50%</p>
        </div>

      </div>

      <div className="flex justify-between items-center">
        <div>
          <h4 className="text-base font-display font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <DollarSign size={16} className="text-cyan-400" /> Capital &amp; Cash Flow Ledger
          </h4>
          <p className="text-xs text-[#a1a1aa] mt-0.5">Tracking net worth progression ensures financial discipline and ultimate sovereignty.</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold py-2 px-3.5 rounded-lg flex items-center gap-1.5 text-xs font-display transition cursor-pointer"
        >
          <Plus size={14} /> {showForm ? "Hide Form" : "Log Month Financials"}
        </button>
      </div>

      {/* Add Month Finance Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-[#121214] border border-[#27272a] p-5 rounded-2xl shadow-xl space-y-4">
          <h3 className="text-xs font-display font-bold uppercase tracking-wider text-cyan-400">Log Month Financial Balance Statement</h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] text-[#71717a] font-mono">MONTHLY WINDOW</label>
              <input 
                type="text" 
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                placeholder="e.g. July 2026"
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                required
              />
            </div>
            
            <div className="space-y-1">
              <label className="text-[10px] text-[#71717a] font-mono">BASE SALARY ($)</label>
              <input 
                type="number" 
                value={income}
                onChange={(e) => setIncome(parseInt(e.target.value) || 0)}
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-[#71717a] font-mono">TRADING REVENUE ($)</label>
              <input 
                type="number" 
                value={tradingProfit}
                onChange={(e) => setTradingProfit(parseInt(e.target.value) || 0)}
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-[#71717a] font-mono">TOTAL EXPENSES ($)</label>
              <input 
                type="number" 
                value={expenses}
                onChange={(e) => setExpenses(parseInt(e.target.value) || 0)}
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-[#71717a] font-mono">LIQUID SAVINGS TRANSFERS ($)</label>
              <input 
                type="number" 
                value={savings}
                onChange={(e) => setSavings(parseInt(e.target.value) || 0)}
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-[#71717a] font-mono">INVESTED CAPITAL ($)</label>
              <input 
                type="number" 
                value={investment}
                onChange={(e) => setInvestment(parseInt(e.target.value) || 0)}
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-[#71717a] font-mono">COMPREHENSIVE NET WORTH ($)</label>
              <input 
                type="number" 
                value={netWorth}
                onChange={(e) => setNetWorth(parseInt(e.target.value) || 0)}
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                required
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-cyan-400 hover:bg-cyan-500 text-slate-950 font-bold py-2.5 px-4 rounded-lg font-display text-xs transition cursor-pointer"
          >
            Commit Balance Statement Record
          </button>
        </form>
      )}

      {/* Financial Statement Records */}
      <div className="bg-[#121214] border border-[#27272a] p-5 rounded-2xl shadow-xl flex flex-col">
        <h4 className="text-xs font-display font-bold uppercase tracking-wider text-white mb-3">
          Monthly Balance Statement History Ledger
        </h4>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#27272a] text-[#71717a]">
                <th className="py-2">Month Window</th>
                <th className="py-2 text-right">Base Income</th>
                <th className="py-2 text-right">Trading Profits</th>
                <th className="py-2 text-right">Outflow Expenses</th>
                <th className="py-2 text-right">Savings Rate</th>
                <th className="py-2 text-right">Net Worth</th>
                <th className="py-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {financeLogs.map(f => {
                const monthlyInflows = f.income + f.tradingProfit;
                const monthlyOutlays = f.expenses;
                const saved = f.savings + f.investment;
                const sRate = monthlyInflows > 0 ? Math.round((saved / monthlyInflows) * 100) : 0;

                return (
                  <tr key={f.id} className="border-b border-[#27272a] hover:bg-[#1c1c1f]/50 transition text-gray-200">
                    <td className="py-3 font-semibold text-white">{f.month}</td>
                    <td className="py-3 text-right">${f.income.toLocaleString()}</td>
                    <td className="py-3 text-right text-emerald-400 font-bold">+${f.tradingProfit.toLocaleString()}</td>
                    <td className="py-3 text-right text-rose-400">${f.expenses.toLocaleString()}</td>
                    <td className="py-3 text-right text-[#D4AF37] font-bold">{sRate}%</td>
                    <td className="py-3 text-right text-cyan-400 font-bold">${f.netWorth.toLocaleString()}</td>
                    <td className="py-3 text-right">
                      <button 
                        onClick={() => onDeleteFinance(f.id)}
                        className="p-1 text-rose-400 hover:bg-rose-500/10 rounded transition cursor-pointer"
                        title="Delete Financial statement log"
                      >
                        <Trash2 size={12} />
                      </button>
                    </td>
                  </tr>
                );
              })}
              {financeLogs.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-[#71717a]">No monthly sheets statements logged yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
