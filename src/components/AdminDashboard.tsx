import React, { useState } from 'react';
import { Match, Team, TimelineEvent } from '../types';
import { getMatches, saveMatches, getTeams, getStandings, saveStandings } from '../data/mockData';
import { ShieldCheck, Plus, Play, RotateCcw, VolumeX, AlertCircle, Sparkles, TrendingUp } from 'lucide-react';

interface AdminDashboardProps {
  onNotifyAdminAction: (desc: string) => void;
}

export default function AdminDashboard({ onNotifyAdminAction }: AdminDashboardProps) {
  const [matches, setMatches] = useState<Match[]>(getMatches());
  const teams = getTeams();
  const standings = getStandings();

  // Selected match to edit
  const [editingMatchId, setEditingMatchId] = useState<string>('');

  // Add new match Form States
  const [newHome, setNewHome] = useState('juv');
  const [newAway, setNewAway] = useState('int');
  const [newLeague, setNewLeague] = useState('Serie A');
  const [newStartTime, setNewStartTime] = useState('Today 21:00');
  const [newStatus, setNewStatus] = useState<'LIVE' | 'UPCOMING' | 'FINISHED'>('UPCOMING');
  const [newDescription, setNewDescription] = useState('Classic championship duel of high octane visual proportions.');

  // Selected match object
  const currentMatch = matches.find((m) => m.id === editingMatchId);

  const handleUpdateMatchesList = (updated: Match[]) => {
    setMatches(updated);
    saveMatches(updated);
  };

  const handleCreateMatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (newHome === newAway) {
      alert("Home team cannot match away team.");
      return;
    }

    const home = teams.find((t) => t.id === newHome);
    const away = teams.find((t) => t.id === newAway);
    if (!home || !away) return;

    const newMatchObj: Match = {
      id: `match_${Date.now()}`,
      homeTeamId: newHome,
      awayTeamId: newAway,
      homeScore: 0,
      awayScore: 0,
      status: newStatus,
      startTime: newStartTime,
      league: newLeague,
      streamUrl: `mock_${Date.now()}`,
      currentMinute: newStatus === 'LIVE' ? 1 : 0,
      viewerCount: newStatus === 'LIVE' ? 45000 : 0,
      description: newDescription,
      stats: {
        possession: { home: 50, away: 50 },
        shots: { home: 0, away: 0 },
        shotsOnTarget: { home: 0, away: 0 },
        corners: { home: 0, away: 0 },
        fouls: { home: 0, away: 0 },
        yellowCards: { home: 0, away: 0 },
        redCards: { home: 0, away: 0 }
      },
      timeline: []
    };

    const updated = [newMatchObj, ...matches];
    handleUpdateMatchesList(updated);
    onNotifyAdminAction(`Created new match: ${home.name} vs ${away.name}!`);
    // Clear selections
    setNewDescription('');
  };

  const handleScoreAdjust = (matchId: string, team: 'home' | 'away', operation: 'up' | 'down') => {
    const updated = matches.map((m) => {
      if (m.id === matchId) {
        let score = team === 'home' ? m.homeScore : m.awayScore;
        if (operation === 'up') score += 1;
        if (operation === 'down' && score > 0) score -= 1;

        // Propagate goal event automatically
        const finalHome = team === 'home' ? score : m.homeScore;
        const finalAway = team === 'away' ? score : m.awayScore;
        const scoringTeam = team === 'home' ? teams.find(t => t.id === m.homeTeamId) : teams.find(t => t.id === m.awayTeamId);

        let newTimeline = [...m.timeline];
        if (operation === 'up' && m.status === 'LIVE') {
          const goalEv: TimelineEvent = {
            id: `ev_${Date.now()}`,
            minute: m.currentMinute,
            type: 'GOAL',
            teamId: scoringTeam?.id,
            detail: `GOAL! ${scoringTeam?.name} score. Spectacular strike in box!`
          };
          newTimeline.push(goalEv);
        }

        return {
          ...m,
          homeScore: finalHome,
          awayScore: finalAway,
          timeline: newTimeline
        };
      }
      return m;
    });

    handleUpdateMatchesList(updated);
    if (operation === 'up') {
      onNotifyAdminAction("GOAL! Score updated successfully, timeline event created!");
    } else {
      onNotifyAdminAction("Score adjusted manually.");
    }
  };

  const handleMinuteAdjust = (matchId: string, value: number) => {
    const updated = matches.map((m) => {
      if (m.id === matchId) {
        return { ...m, currentMinute: value };
      }
      return m;
    });
    handleUpdateMatchesList(updated);
  };

  const handleStatusToggle = (matchId: string, newStats: 'LIVE' | 'UPCOMING' | 'FINISHED') => {
    const updated = matches.map((m) => {
      if (m.id === matchId) {
        const resetMinute = newStats === 'LIVE' ? (m.currentMinute || 1) : newStats === 'FINISHED' ? 90 : 0;
        return { ...m, status: newStats, currentMinute: resetMinute, viewerCount: newStats === 'LIVE' ? 120000 : 0 };
      }
      return m;
    });
    handleUpdateMatchesList(updated);
    onNotifyAdminAction(`Broadcasting status modified to ${newStats}!`);
  };

  // Admin inserts manual game incident card
  const handleTriggerCustomEvent = (matchId: string, eventType: 'YELLOW_CARD' | 'RED_CARD' | 'SUBSTITUTION') => {
    const active = matches.find((m) => m.id === matchId);
    if (!active) return;

    const incidentTeamId = Math.random() > 0.5 ? active.homeTeamId : active.awayTeamId;
    const incidentTeamObj = teams.find((t) => t.id === incidentTeamId);
    
    let detailMsg = '';
    if (eventType === 'YELLOW_CARD') {
      detailMsg = `Yellow card given to ${incidentTeamObj?.shortName} defender for slide blocking.`;
    } else if (eventType === 'RED_CARD') {
      detailMsg = `Direct RED CARD issued! Serious challenge from ${incidentTeamObj?.shortName}.`;
    } else {
      detailMsg = `Tactical substitution completed. fresh legs brought on.`;
    }

    const updated = matches.map((m) => {
      if (m.id === matchId) {
        const incident: TimelineEvent = {
          id: `incident_${Date.now()}`,
          minute: m.currentMinute,
          type: eventType,
          teamId: incidentTeamId,
          detail: detailMsg
        };

        const statsMutated = { ...m.stats };
        if (eventType === 'YELLOW_CARD') {
          if (incidentTeamId === m.homeTeamId) statsMutated.yellowCards.home += 1;
          else statsMutated.yellowCards.away += 1;
        } else if (eventType === 'RED_CARD') {
          if (incidentTeamId === m.homeTeamId) statsMutated.redCards.home += 1;
          else statsMutated.redCards.away += 1;
        }

        return {
          ...m,
          timeline: [...m.timeline, incident],
          stats: statsMutated
        };
      }
      return m;
    });

    handleUpdateMatchesList(updated);
    onNotifyAdminAction(`${eventType} incident triggered dynamically! Restructuring stats.`);
  };

  // Reset database entirely to defaults to unlock clean states
  const handleHardReset = () => {
    if (confirm("Reset ALL match timelines, fixtures and standings points back to initial presets?")) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="space-y-8" id="admin-dashboard-root">
      {/* Page Title & Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-orange-500 uppercase tracking-widest flex items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-orange-400" />
            Developer Command Center
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Stadium Orchestration Admin
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            God-mode console: control scores, trigger real-time goals/cards, create matches, and reset point values.
          </p>
        </div>

        <button
          onClick={handleHardReset}
          className="bg-red-950/60 hover:bg-red-900 border border-red-900 text-xs px-4 py-2 rounded-xl text-red-400 font-bold transition-all flex items-center gap-1.5 shrink-0"
        >
          <RotateCcw className="w-4 h-4" /> Hard Reset Database
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Create new fixture slot */}
        <div className="lg:col-span-1 bg-zinc-950 border border-zinc-900 rounded-2xl p-6 space-y-5">
          <h2 className="text-lg font-extrabold text-white uppercase border-b border-zinc-900 pb-3 flex items-center gap-1.5">
            <Plus className="w-5 h-5 text-orange-500" /> Register Live Broadcast
          </h2>

          <form onSubmit={handleCreateMatch} className="space-y-4 text-xs font-semibold text-zinc-400">
            <div>
              <label className="block mb-1 text-zinc-400">Home Club</label>
              <select
                value={newHome}
                onChange={(e) => setNewHome(e.target.value)}
                className="w-full px-4 py-2.5 text-xs bg-zinc-900 border border-zinc-800 rounded-xl focus:outline-none focus:border-orange-500 text-white"
              >
                {teams.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.logo} {t.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block mb-1 text-zinc-400">Away Club</label>
              <select
                value={newAway}
                onChange={(e) => setNewAway(e.target.value)}
                className="w-full px-4 py-2.5 text-xs bg-zinc-900 border border-zinc-800 rounded-xl focus:outline-none focus:border-orange-500 text-white"
              >
                {teams.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.logo} {t.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block mb-1 text-zinc-400">Championship League</label>
              <select
                value={newLeague}
                onChange={(e) => setNewLeague(e.target.value)}
                className="w-full px-4 py-2.5 text-xs bg-zinc-900 border border-zinc-800 rounded-xl focus:outline-none focus:border-orange-500 text-white"
              >
                <option value="Serie A">Serie A Enilive</option>
                <option value="Champions League">UEFA Champions League</option>
                <option value="Premier League">Premier League</option>
              </select>
            </div>

            <div>
              <label className="block mb-1 text-zinc-400">Kickoff Slot</label>
              <input
                type="text"
                value={newStartTime}
                onChange={(e) => setNewStartTime(e.target.value)}
                placeholder="e.g. Tomorrow 20:45"
                className="w-full px-4 py-2.5 text-xs bg-zinc-900 border border-zinc-800 rounded-xl focus:outline-none focus:border-orange-500 text-white font-medium"
              />
            </div>

            <div>
              <label className="block mb-1 text-zinc-400">Default Status</label>
              <div className="flex bg-zinc-900 p-1 border border-zinc-800 rounded-xl">
                {(['UPCOMING', 'LIVE', 'FINISHED'] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setNewStatus(s)}
                    className={`flex-1 py-1.5 text-[10px] font-bold rounded-lg transition-all ${
                      newStatus === s ? 'bg-orange-600 text-white' : 'text-zinc-500 hover:text-white'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block mb-1 text-zinc-400">Short Synopsis</label>
              <textarea
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
                placeholder="Briefly review key strategies..."
                rows={2}
                className="w-full px-4 py-2.5 text-xs bg-zinc-900 border border-zinc-800 rounded-xl focus:outline-none focus:border-orange-500 text-white"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 mt-2 font-bold uppercase tracking-wider text-xs text-white bg-orange-600 hover:bg-orange-700 active:bg-orange-800 rounded-xl transition-all shadow-lg shadow-orange-600/10"
            >
              Construct Slot
            </button>
          </form>
        </div>

        {/* Right Columns: Active scorekeeper editor and streams list */}
        <div className="lg:col-span-2 bg-zinc-950 border border-zinc-900 rounded-2xl p-6 space-y-6">
          <h2 className="text-lg font-extrabold text-white uppercase border-b border-zinc-900 pb-3 flex items-center gap-1.5">
            <Play className="w-5 h-5 text-orange-500" /> Live Orchestration Controller
          </h2>

          <div className="space-y-4">
            <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest">Select match to manage:</label>
            <select
              value={editingMatchId}
              onChange={(e) => setEditingMatchId(e.target.value)}
              className="w-full px-4 py-3 text-xs bg-zinc-900 border border-zinc-800 rounded-xl focus:outline-none focus:border-orange-500 text-white font-bold"
            >
              <option value="">-- Choose active stream --</option>
              {matches.map((m) => {
                const home = teams.find((t) => t.id === m.homeTeamId);
                const away = teams.find((t) => t.id === m.awayTeamId);
                return (
                  <option key={m.id} value={m.id}>
                    {m.league} • {home?.shortName} ({m.homeScore}) vs ({m.awayScore}) {away?.shortName} [{m.status}]
                  </option>
                );
              })}
            </select>
          </div>

          {currentMatch ? (
            <div className="p-5 bg-zinc-900/60 border border-zinc-900 rounded-xl space-y-6 animate-fade-in text-xs font-semibold text-zinc-400">
              {/* Match overview details */}
              <div className="flex justify-between items-center bg-black/40 border border-zinc-800 p-3 rounded-lg">
                <span className="text-[#00E5FF] font-bold text-[10px] tracking-wider uppercase">{currentMatch.league}</span>
                <span className="text-orange-400 font-mono text-[10px] uppercase font-bold">Ref: {currentMatch.id}</span>
              </div>

              {/* Status Toggles */}
              <div className="space-y-2">
                <label className="block text-zinc-400 tracking-wider">Modify Broadcast Status</label>
                <div className="flex gap-2">
                  {(['LIVE', 'UPCOMING', 'FINISHED'] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => handleStatusToggle(currentMatch.id, s)}
                      className={`flex-1 py-2 font-bold tracking-wider rounded-lg border uppercase transition-all ${
                        currentMatch.status === s
                          ? 'bg-orange-600 text-white border-orange-500 shadow'
                          : 'bg-zinc-900/80 text-zinc-500 border-zinc-800 hover:text-white'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* LIVE parameters adjustment (score and minutes counter) */}
              {currentMatch.status === 'LIVE' && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    {/* Home Score Up/Down */}
                    <div className="bg-zinc-950 p-4 border border-zinc-800 rounded-xl flex items-center justify-between">
                      <div>
                        <div className="font-extrabold text-white text-[10px] uppercase tracking-wider mb-1">Home Score</div>
                        <div className="text-xl font-mono text-zinc-100">{currentMatch.homeScore} Goals</div>
                      </div>
                      <div className="flex gap-1.5 shrink-0">
                        <button
                          onClick={() => handleScoreAdjust(currentMatch.id, 'home', 'down')}
                          className="w-8 h-8 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white font-mono flex items-center justify-center font-bold text-sm"
                        >
                          -
                        </button>
                        <button
                          onClick={() => handleScoreAdjust(currentMatch.id, 'home', 'up')}
                          className="w-8 h-8 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-mono flex items-center justify-center font-bold text-sm"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Away Score */}
                    <div className="bg-zinc-950 p-4 border border-zinc-800 rounded-xl flex items-center justify-between">
                      <div>
                        <div className="font-extrabold text-white text-[10px] uppercase tracking-wider mb-1">Away Score</div>
                        <div className="text-xl font-mono text-zinc-100">{currentMatch.awayScore} Goals</div>
                      </div>
                      <div className="flex gap-1.5 shrink-0">
                        <button
                          onClick={() => handleScoreAdjust(currentMatch.id, 'away', 'down')}
                          className="w-8 h-8 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white font-mono flex items-center justify-center font-bold text-sm"
                        >
                          -
                        </button>
                        <button
                          onClick={() => handleScoreAdjust(currentMatch.id, 'away', 'up')}
                          className="w-8 h-8 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-mono flex items-center justify-center font-bold text-sm"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Minute slider control */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-zinc-400">Match Minute Counter</label>
                      <span className="font-mono text-orange-400 font-extrabold text-sm bg-zinc-950 border border-zinc-800 px-2 py-0.5 rounded">
                        MIN {currentMatch.currentMinute}'
                      </span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="90"
                      value={currentMatch.currentMinute}
                      onChange={(e) => handleMinuteAdjust(currentMatch.id, Number(e.target.value))}
                      className="w-full accent-orange-600 h-1.5 bg-zinc-950 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>

                  {/* Incident generation trigger block */}
                  <div className="space-y-2">
                    <label className="block text-zinc-400">Inject Match Incidents (Real-time update)</label>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        onClick={() => handleTriggerCustomEvent(currentMatch.id, 'YELLOW_CARD')}
                        className="bg-yellow-950/40 text-yellow-400 border border-yellow-900 py-2.5 px-3 rounded-lg font-bold text-[10px] uppercase tracking-wider hover:bg-yellow-900/10"
                      >
                        🟨 Yellow Card
                      </button>
                      <button
                        onClick={() => handleTriggerCustomEvent(currentMatch.id, 'RED_CARD')}
                        className="bg-red-950/40 text-red-400 border border-red-900 py-2.5 px-3 rounded-lg font-bold text-[10px] uppercase tracking-wider hover:bg-red-900/10"
                      >
                        🟥 Red Card
                      </button>
                      <button
                        onClick={() => handleTriggerCustomEvent(currentMatch.id, 'SUBSTITUTION')}
                        className="bg-zinc-950 text-cyan-400 border border-zinc-800 py-2.5 px-3 rounded-lg font-bold text-[10px] uppercase tracking-wider hover:bg-zinc-900"
                      >
                        🔄 Substitution
                      </button>
                    </div>
                  </div>
                </>
              )}

              {/* General details recap */}
              <div className="text-zinc-500 font-medium leading-relaxed italic bg-zinc-950/50 p-3 rounded border border-zinc-900 text-[10px] flex gap-2 items-start">
                <AlertCircle className="w-4 h-4 text-orange-500/70 shrink-0 mt-0.5" />
                <span>
                  Adjusting these inputs pushes updates immediately into the localized persistent storage layers. Anyone watching the matching stream right now receives live scoring goals alerts.
                </span>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center bg-zinc-900/20 border border-dashed border-zinc-800 rounded-xl text-zinc-500">
              <Sparkles className="w-8 h-8 text-zinc-700 mx-auto mb-2" />
              <p className="text-xs font-semibold">Select a live stream matchup above to access real-time game administration sliders.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
