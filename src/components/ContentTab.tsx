import React, { useState } from "react";
import { 
  Play, Video, Send, Eye, Heart, MessageSquare, Share2, Users, 
  Clock, Plus, Trash2, Award, Zap, Sparkles
} from "lucide-react";
import { ContentLog } from "../types";

interface ContentTabProps {
  contentLogs: ContentLog[];
  onAddContent: (log: Omit<ContentLog, "id">) => void;
  onDeleteContent: (id: string) => void;
}

export const ContentTab: React.FC<ContentTabProps> = ({
  contentLogs,
  onAddContent,
  onDeleteContent
}) => {
  const [idea, setIdea] = useState("");
  const [platform, setPlatform] = useState<"YouTube" | "TikTok" | "Instagram" | "Twitter/X" | "LinkedIn">("TikTok");
  const [status, setStatus] = useState<"Idea" | "Recorded" | "Edited" | "Published">("Idea");
  const [views, setViews] = useState(0);
  const [likes, setLikes] = useState(0);
  const [comments, setComments] = useState(0);
  const [shares, setShares] = useState(0);
  const [saves, setSaves] = useState(0);
  const [followersGained, setFollowersGained] = useState(0);
  const [watchTimeHours, setWatchTimeHours] = useState(0);
  const [showForm, setShowForm] = useState(false);

  // Stats calculation
  const totalPosts = contentLogs.filter(c => c.status === "Published").length;
  const totalViews = contentLogs.reduce((sum, c) => sum + c.views, 0);
  const totalLikes = contentLogs.reduce((sum, c) => sum + c.likes, 0);
  const totalFollowers = contentLogs.reduce((sum, c) => sum + c.followersGained, 0);
  const totalWatchTime = contentLogs.reduce((sum, c) => sum + c.watchTimeHours, 0);
  
  // Total engagement rate (Likes + Comments + Shares + Saves) / Views
  const totalEngagements = contentLogs.reduce((sum, c) => sum + c.likes + c.comments + c.shares + c.saves, 0);
  const avgEngagement = totalViews > 0 
    ? Math.round((totalEngagements / totalViews) * 100 * 10) / 10 
    : 0;

  // Best Performing content based on views
  const bestContent = [...contentLogs]
    .filter(c => c.status === "Published")
    .sort((a, b) => b.views - a.views)[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddContent({
      date: new Date().toISOString().split("T")[0],
      dayNumber: 75, // active day
      idea,
      platform,
      status,
      views: status === "Published" ? views : 0,
      likes: status === "Published" ? likes : 0,
      comments: status === "Published" ? comments : 0,
      shares: status === "Published" ? shares : 0,
      saves: status === "Published" ? saves : 0,
      followersGained: status === "Published" ? followersGained : 0,
      watchTimeHours: status === "Published" ? watchTimeHours : 0
    });

    setIdea("");
    setViews(0);
    setLikes(0);
    setComments(0);
    setShares(0);
    setSaves(0);
    setFollowersGained(0);
    setWatchTimeHours(0);
    setShowForm(false);
  };

  return (
    <div id="content-tracker-container" className="space-y-6">
      
      {/* HUD Metrics Panel */}
      <div id="content-stats-hud" className="grid grid-cols-2 md:grid-cols-5 gap-4">
        
        <div className="bg-[#121214] border border-[#27272a] p-4 rounded-xl shadow">
          <span className="text-[10px] text-[#71717a] font-mono block">TOTAL PUBLISHED</span>
          <h3 className="text-2xl font-display font-bold text-white mt-1">{totalPosts} <span className="text-xs text-[#71717a]">videos</span></h3>
          <p className="text-xs text-[#a1a1aa] mt-1 font-mono">{contentLogs.filter(c => c.status !== "Published").length} Ideas/In-Progress</p>
        </div>

        <div className="bg-[#121214] border border-[#27272a] p-4 rounded-xl shadow">
          <span className="text-[10px] text-[#71717a] font-mono block">TOTAL IMPRESSIONS / VIEWS</span>
          <h3 className="text-2xl font-display font-bold text-cyan-400 mt-1">{totalViews.toLocaleString()}</h3>
          <p className="text-xs text-[#a1a1aa] mt-1 font-mono">Brand compound rate</p>
        </div>

        <div className="bg-[#121214] border border-[#27272a] p-4 rounded-xl shadow">
          <span className="text-[10px] text-[#71717a] font-mono block">ENGAGEMENT RATE</span>
          <h3 className="text-2xl font-display font-bold text-[#D4AF37] mt-1">{avgEngagement}%</h3>
          <p className="text-xs text-[#a1a1aa] mt-1 font-mono">Standard industry: &gt; 5%</p>
        </div>

        <div className="bg-[#121214] border border-[#27272a] p-4 rounded-xl shadow">
          <span className="text-[10px] text-[#71717a] font-mono block">AUDIENCE GAINED</span>
          <h3 className="text-2xl font-display font-bold text-emerald-400 mt-1">+{totalFollowers.toLocaleString()}</h3>
          <p className="text-xs text-[#a1a1aa] mt-1 font-mono">Organic growth</p>
        </div>

        <div className="bg-[#121214] border border-[#27272a] p-4 rounded-xl shadow">
          <span className="text-[10px] text-[#71717a] font-mono block">CUMULATIVE WATCH TIME</span>
          <h3 className="text-2xl font-display font-bold text-purple-400 mt-1">{totalWatchTime.toLocaleString()} <span className="text-xs text-[#71717a]">hrs</span></h3>
          <p className="text-xs text-[#a1a1aa] mt-1 font-mono">Audience retention metric</p>
        </div>

      </div>

      <div className="flex justify-between items-center">
        <div>
          <h4 className="text-base font-display font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <Zap size={16} className="text-red-400" /> Creator Platform Tracker &amp; Pipeline
          </h4>
          <p className="text-xs text-[#a1a1aa] mt-0.5">Automating video content output builds your personal brand leverage.</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold py-2 px-3.5 rounded-lg flex items-center gap-1.5 text-xs font-display transition cursor-pointer"
        >
          <Plus size={14} /> {showForm ? "Hide Pipeline Form" : "Log Content Idea"}
        </button>
      </div>

      {/* Add Content Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-[#121214] border border-[#27272a] p-5 rounded-2xl shadow-xl space-y-4">
          <h3 className="text-xs font-display font-bold uppercase tracking-wider text-cyan-400">Content Pipeline &amp; Metadata Entry</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1 md:col-span-2">
              <label className="text-[10px] text-[#a1a1aa] font-mono">CONTENT IDEA / SCRIPT WORKING TITLE</label>
              <input 
                type="text" 
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
                placeholder="e.g. How strategy hopping blew my trading profits in 1 day..."
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2.5 rounded-lg text-white"
                required
              />
            </div>
            
            <div className="space-y-1">
              <label className="text-[10px] text-[#a1a1aa] font-mono">DISTRIBUTION CHANNEL</label>
              <select 
                value={platform}
                onChange={(e) => setPlatform(e.target.value as any)}
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2.5 rounded-lg text-white h-[38px]"
              >
                <option value="TikTok">TikTok</option>
                <option value="YouTube">YouTube</option>
                <option value="Instagram">Instagram</option>
                <option value="Twitter/X">Twitter/X</option>
                <option value="LinkedIn">LinkedIn</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-[#a1a1aa] font-mono">PRODUCTION STATUS</label>
              <select 
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2.5 rounded-lg text-white h-[38px]"
              >
                <option value="Idea">Idea</option>
                <option value="Recorded">Recorded</option>
                <option value="Edited">Edited</option>
                <option value="Published">Published</option>
              </select>
            </div>

            {status === "Published" && (
              <>
                <div className="space-y-1">
                  <label className="text-[10px] text-[#a1a1aa] font-mono">VIEWS</label>
                  <input 
                    type="number" 
                    value={views}
                    onChange={(e) => setViews(parseInt(e.target.value) || 0)}
                    className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2.5 rounded-lg text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-[#a1a1aa] font-mono">LIKES</label>
                  <input 
                    type="number" 
                    value={likes}
                    onChange={(e) => setLikes(parseInt(e.target.value) || 0)}
                    className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2.5 rounded-lg text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-[#a1a1aa] font-mono">COMMENTS</label>
                  <input 
                    type="number" 
                    value={comments}
                    onChange={(e) => setComments(parseInt(e.target.value) || 0)}
                    className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2.5 rounded-lg text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-[#a1a1aa] font-mono">SHARES</label>
                  <input 
                    type="number" 
                    value={shares}
                    onChange={(e) => setShares(parseInt(e.target.value) || 0)}
                    className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2.5 rounded-lg text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-[#a1a1aa] font-mono">SAVES</label>
                  <input 
                    type="number" 
                    value={saves}
                    onChange={(e) => setSaves(parseInt(e.target.value) || 0)}
                    className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2.5 rounded-lg text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-[#a1a1aa] font-mono">NET FOLLOWERS GAINED</label>
                  <input 
                    type="number" 
                    value={followersGained}
                    onChange={(e) => setFollowersGained(parseInt(e.target.value) || 0)}
                    className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2.5 rounded-lg text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-[#a1a1aa] font-mono">WATCH TIME (HOURS)</label>
                  <input 
                    type="number" 
                    value={watchTimeHours}
                    onChange={(e) => setWatchTimeHours(parseInt(e.target.value) || 0)}
                    className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2.5 rounded-lg text-white"
                  />
                </div>
              </>
            )}
          </div>

          <button 
            type="submit"
            className="w-full bg-cyan-400 hover:bg-cyan-500 text-slate-950 font-bold py-2.5 px-4 rounded-lg font-display text-xs transition cursor-pointer"
          >
            Commit Content Record to Pipeline
          </button>
        </form>
      )}

      {/* Best content highlighting card & content list */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Best Performing Piece */}
        <div className="bg-[#121214] border border-[#27272a] p-5 rounded-2xl shadow-xl flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-display font-bold uppercase tracking-wider text-cyan-400 mb-3 flex items-center gap-1.5">
              <Award size={14} /> Highest-Performance Content Asset
            </h4>
            {bestContent ? (
              <div className="space-y-4">
                <div className="p-3 bg-[#1c1c1f] border border-[#27272a] rounded-xl relative overflow-hidden">
                  <div className="absolute top-2 right-2 text-rose-500/10"><Video size={40} /></div>
                  <span className="text-[9px] font-mono bg-rose-950/40 text-rose-400 px-1.5 py-0.5 rounded font-bold">{bestContent.platform}</span>
                  <p className="text-xs font-display font-semibold text-white mt-2 leading-relaxed">"{bestContent.idea}"</p>
                  <p className="text-[10px] font-mono text-[#71717a] mt-1">Logged Day {bestContent.dayNumber}</p>
                </div>

                <div className="grid grid-cols-2 gap-2.5 font-mono text-[11px]">
                  <div className="bg-[#1c1c1f] p-2 rounded-lg border border-[#27272a] flex items-center gap-1.5">
                    <Eye size={12} className="text-blue-400" />
                    <div>
                      <span className="text-[#71717a] text-[9px] block uppercase">Views</span>
                      <span className="text-white font-bold">{bestContent.views.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="bg-[#1c1c1f] p-2 rounded-lg border border-[#27272a] flex items-center gap-1.5">
                    <Heart size={12} className="text-rose-400" />
                    <div>
                      <span className="text-[#71717a] text-[9px] block uppercase">Likes</span>
                      <span className="text-white font-bold">{bestContent.likes.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="bg-[#1c1c1f] p-2 rounded-lg border border-[#27272a] flex items-center gap-1.5">
                    <Users size={12} className="text-emerald-400" />
                    <div>
                      <span className="text-[#71717a] text-[9px] block uppercase">Subscribers</span>
                      <span className="text-white font-bold">+{bestContent.followersGained}</span>
                    </div>
                  </div>
                  <div className="bg-[#1c1c1f] p-2 rounded-lg border border-[#27272a] flex items-center gap-1.5">
                    <Clock size={12} className="text-purple-400" />
                    <div>
                      <span className="text-[#71717a] text-[9px] block uppercase">Watch Hours</span>
                      <span className="text-white font-bold">{bestContent.watchTimeHours} hrs</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-xs font-mono text-[#71717a]">No published content assets logged yet.</div>
            )}
          </div>
          <div className="border-t border-[#27272a] pt-3 mt-4 text-[10px] font-mono text-[#71717a]">
            *Identified dynamically based on total raw impressions.
          </div>
        </div>

        {/* Content Pipeline Feed Ledger */}
        <div className="bg-[#121214] border border-[#27272a] p-5 rounded-2xl shadow-xl lg:col-span-2 flex flex-col h-[400px]">
          <h4 className="text-xs font-display font-bold uppercase tracking-wider text-white mb-3">
            Content Asset Ledger & Pipeline
          </h4>

          <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
            {contentLogs.map(asset => (
              <div 
                key={asset.id} 
                className="p-3 bg-[#1c1c1f]/50 border border-[#27272a] rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-3 hover:bg-[#1c1c1f] transition"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded uppercase ${
                      asset.platform === "TikTok" ? "bg-cyan-950/40 text-cyan-400 border border-cyan-500/20" :
                      asset.platform === "YouTube" ? "bg-red-950/40 text-red-400 border border-red-500/20" :
                      "bg-blue-950/40 text-blue-400 border border-blue-500/20"
                    }`}>
                      {asset.platform}
                    </span>
                    <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded uppercase font-semibold ${
                      asset.status === "Published" ? "bg-emerald-950 text-emerald-400 border border-emerald-500/20" :
                      asset.status === "Edited" ? "bg-blue-950 text-blue-400" :
                      asset.status === "Recorded" ? "bg-amber-950 text-amber-400" : "bg-gray-800 text-gray-400"
                    }`}>
                      {asset.status}
                    </span>
                    <span className="text-[9px] font-mono text-[#71717a] bg-[#27272a] px-1.5 py-0.5 rounded uppercase">D{asset.dayNumber}</span>
                  </div>
                  <p className="text-xs font-display font-semibold text-white leading-snug">{asset.idea}</p>
                </div>

                <div className="flex items-center gap-4 shrink-0 w-full md:w-auto justify-between md:justify-end border-t border-[#27272a] md:border-t-0 pt-2 md:pt-0">
                  {asset.status === "Published" ? (
                    <div className="text-right font-mono text-[11px] space-y-0.5">
                      <div className="text-cyan-400 font-bold">{asset.views.toLocaleString()} views</div>
                      <div className="text-[#71717a]">+{asset.followersGained} Followers</div>
                    </div>
                  ) : (
                    <span className="text-[11px] font-mono text-[#71717a]">Pipeline Active</span>
                  )}

                  <button 
                    onClick={() => onDeleteContent(asset.id)}
                    className="p-1.5 bg-[#27272a] text-rose-400 rounded-lg hover:bg-rose-500/10 transition cursor-pointer shrink-0"
                    title="Delete Content Asset"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>

              </div>
            ))}
            {contentLogs.length === 0 && (
              <div className="text-center py-20 text-xs font-mono text-[#71717a]">No content ideas logged yet. Click Log Content Idea above to begin.</div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
