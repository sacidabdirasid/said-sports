import React, { useState } from 'react';
import { Match, Team } from '../types';
import { CalendarDays, Play, Sparkles, AlertCircle, Clock } from 'lucide-react';

interface FixturesSectionProps {
  matches: Match[];
  teams: Team[];
  onWatch: (matchId: string) => void;
  onNotifyUpcoming: (matchTitle: string) => void;
}

export default function FixturesSection({ matches, teams, onWatch, onNotifyUpcoming }: FixturesSectionProps) {
  const [filterStatus, setFilterStatus] = useState<'ALL' | 'UPCOMING' | 'FINISHED' | 'LIVE'>('ALL');
  const [selectedLeague, setSelectedLeague] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const leagues = ['ALL', 'Serie A', 'Champions League', 'Premier League'];

  const filteredMatches = matches.filter((m) => {
    const homeTeam = teams.find((t) => t.id === m.homeTeamId);
    const awayTeam = teams.find((t) => t.id === m.awayTeamId);
    const homeName = homeTeam?.name.toLowerCase() || '';
    const awayName = awayTeam?.name.toLowerCase() || '';
    const q = searchQuery.toLowerCase();

    // Search matches
    const matchesSearch = homeName.includes(q) || awayName.includes(q) || m.league.toLowerCase().includes(q);

    // League Match
    const matchesLeague = selectedLeague === 'ALL' || m.league === selectedLeague;

    // Status Match
    const matchesStatus = filterStatus === 'ALL' || m.status === filterStatus;

    return matchesSearch && matchesLeague && matchesStatus;
  });

  return (
    <div className="space-y-6" id="fixtures-section">
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white uppercase flex items-center gap-2">
            <CalendarDays className="w-5 h-5 text-red-500" />
            Fixtures & Broadcast Slots
          </h2>
          <p className="text-xs text-zinc-400 mt-1">Explore past highlights, live channels, and future premier kickoffs.</p>
        </div>

        {/* Filters bar */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Status buttons */}
          <div className="flex bg-zinc-950 p-1 border border-zinc-900 rounded-xl">
            {(['ALL', 'LIVE', 'UPCOMING', 'FINISHED'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  filterStatus === status ? 'bg-red-600 text-white shadow' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          {/* League dropdown Selector */}
          <select
            value={selectedLeague}
            onChange={(e) => setSelectedLeague(e.target.value)}
            className="bg-zinc-950 border border-zinc-900 font-bold text-xs text-zinc-200 px-3 py-2 rounded-xl focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600"
          >
            {leagues.map((l) => (
              <option key={l} value={l}>
                {l === 'ALL' ? '🌎 All Tournaments' : l}
              </option>
            ))}
          </select>

          {/* Inline search bar */}
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by team..."
            className="bg-zinc-950 border border-zinc-900 font-medium text-xs text-zinc-200 px-3 py-2 rounded-xl focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 w-36 sm:w-44"
          />
        </div>
      </div>

      {filteredMatches.length === 0 ? (
        <div className="text-center py-12 bg-zinc-900/10 border border-zinc-900 rounded-2xl">
          <AlertCircle className="w-8 h-8 text-zinc-600 mx-auto mb-2" />
          <p className="text-sm font-semibold text-zinc-500">No match records find for this filter combination.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="fixtures-grid">
          {filteredMatches.map((m) => {
            const home = teams.find((t) => t.id === m.homeTeamId);
            const away = teams.find((t) => t.id === m.awayTeamId);
            if (!home || !away) return null;

            return (
              <div
                key={m.id}
                className="group relative overflow-hidden bg-zinc-950/80 border border-zinc-900 hover:border-zinc-800 rounded-2xl p-5 hover:bg-zinc-950 flex flex-col justify-between transition-all"
                id={`fixture-card-${m.id}`}
              >
                {/* Header info */}
                <div className="flex items-center justify-between text-[11px] mb-4">
                  <span className="text-zinc-500 font-bold uppercase tracking-wider">{m.league}</span>
                  {m.status === 'LIVE' ? (
                    <span className="flex items-center gap-1 text-red-500 font-bold uppercase tracking-widest animate-pulse-slow">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-600" /> LIVE {m.currentMinute}'
                    </span>
                  ) : m.status === 'UPCOMING' ? (
                    <span className="text-[#FFB300] font-bold uppercase flex items-center gap-1 bg-amber-950/20 border border-amber-900/30 px-1.5 rounded">
                      <Clock className="w-3 h-3" /> Scheduled
                    </span>
                  ) : (
                    <span className="text-zinc-500 font-bold uppercase bg-zinc-900/60 border border-zinc-800/40 px-1.5 rounded">
                      FT Final
                    </span>
                  )}
                </div>

                {/* Scoreboard Arena layout */}
                <div className="flex items-center justify-between py-1">
                  <div className="flex items-center gap-3 w-[45%]">
                    <span className="text-xl sm:text-2xl filter drop-shadow">{home.logo}</span>
                    <span className="text-sm font-semibold text-zinc-100 truncate">{home.name}</span>
                  </div>

                  {m.status === 'FINISHED' ? (
                    <span className="text-sm font-mono font-bold text-zinc-400 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
                      {m.homeScore} - {m.awayScore}
                    </span>
                  ) : m.status === 'LIVE' ? (
                    <span className="text-sm font-mono font-bold text-red-500 bg-red-950 px-2 py-0.5 rounded border border-red-900 animate-pulse">
                      {m.homeScore} - {m.awayScore}
                    </span>
                  ) : (
                    <span className="text-[10px] text-zinc-400 font-mono text-center font-bold px-1.5 py-1 bg-zinc-900 border border-zinc-800 rounded">
                      VS
                    </span>
                  )}

                  <div className="flex items-center justify-end gap-3 w-[45%] text-right">
                    <span className="text-sm font-semibold text-zinc-100 truncate">{away.name}</span>
                    <span className="text-xl sm:text-2xl filter drop-shadow">{away.logo}</span>
                  </div>
                </div>

                {/* Footer and Interactive trigger buttons */}
                <div className="mt-5 pt-4 border-t border-zinc-900/60 flex items-center justify-between gap-2">
                  <span className="text-[10px] text-zinc-500 font-bold shrink-0">
                    {m.status === 'UPCOMING' ? m.startTime : `Kickoff: ${m.startTime}`}
                  </span>

                  {m.status === 'LIVE' ? (
                    <button
                      onClick={() => onWatch(m.id)}
                      className="bg-red-600 hover:bg-red-700 text-white font-extrabold text-[10px] py-1.5 px-3.5 rounded-lg uppercase tracking-wider flex items-center gap-1 shadow-lg shadow-red-600/10"
                    >
                      <Play className="w-3 h-3 fill-current" /> Watch Real-Time
                    </button>
                  ) : m.status === 'UPCOMING' ? (
                    <button
                      onClick={() => onNotifyUpcoming(`${home.name} vs ${away.name}`)}
                      className="bg-zinc-900 hover:bg-zinc-800 text-[#FFD54F] border border-zinc-800 font-bold text-[10px] py-1.5 px-3 rounded-lg uppercase tracking-wider flex items-center gap-1 shrink-0"
                    >
                      <Sparkles className="w-3 h-3" /> Set Alarm
                    </button>
                  ) : (
                    <button
                      onClick={() => onWatch(m.id)}
                      className="bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 font-bold text-[10px] py-1.5 px-3 rounded-lg uppercase tracking-wider flex items-center gap-1"
                    >
                      Recap Match
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
