import React from 'react';
import { Match, Team } from '../types';
import { Play, Users, Tv } from 'lucide-react';

interface LiveCarouselProps {
  liveMatches: Match[];
  teams: Team[];
  onWatch: (matchId: string) => void;
}

export default function LiveCarousel({ liveMatches, teams, onWatch }: LiveCarouselProps) {
  if (liveMatches.length === 0) {
    return (
      <div className="bg-zinc-950 p-6 rounded-2xl border border-zinc-900 border-dashed text-center">
        <Tv className="w-8 h-8 text-zinc-600 mx-auto mb-2" />
        <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wide">No Matches Currently On Broadcast</h3>
        <p className="text-xs text-zinc-500 mt-1">Check scheduled fixtures below for upcoming premium stream slots.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4" id="live-carousel-container">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping" />
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white uppercase font-sans">
            Live Matches Now Showing
          </h2>
        </div>
        <span className="text-xs text-zinc-500 font-mono font-medium hidden sm:inline">
          {liveMatches.length} Streams Active
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="live-carousel-grid">
        {liveMatches.map((m) => {
          const home = teams.find((t) => t.id === m.homeTeamId);
          const away = teams.find((t) => t.id === m.awayTeamId);
          if (!home || !away) return null;

          return (
            <div
              key={m.id}
              onClick={() => onWatch(m.id)}
              className="group relative overflow-hidden bg-zinc-900/60 hover:bg-zinc-900 border border-zinc-800 rounded-2xl p-5 cursor-pointer transition-all duration-300 hover:shadow-[0_0_20px_rgba(239,68,68,0.1)] hover:border-red-600/30"
              id={`live-match-card-${m.id}`}
            >
              {/* Top Row: League & Viewers count */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#00E5FF] bg-cyan-950/40 border border-cyan-900 px-2 py-0.5 rounded">
                  {m.league}
                </span>
                <span className="flex items-center gap-1.5 text-xs font-mono font-bold text-red-500">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                  LIVE {m.currentMinute}'
                </span>
              </div>

              {/* Main Arena Match Score Section */}
              <div className="flex items-center justify-between py-2">
                {/* Home */}
                <div className="flex flex-col items-center flex-1 max-w-[40%] text-center">
                  <span className="text-2xl sm:text-3xl mb-1 filter drop-shadow">{home.logo}</span>
                  <span className="text-sm font-extrabold text-white truncate w-full">{home.name}</span>
                  <span className="text-[10px] text-zinc-500 uppercase font-bold mt-0.5">Home</span>
                </div>

                {/* Score layout */}
                <div className="flex flex-col items-center justify-center px-4">
                  <div className="flex items-center gap-3 bg-black/60 border border-zinc-800 px-4 py-2 rounded-xl">
                    <span className="text-2xl sm:text-3xl font-extrabold font-mono text-red-500">{m.homeScore}</span>
                    <span className="text-zinc-500 font-bold">-</span>
                    <span className="text-2xl sm:text-3xl font-extrabold font-mono text-red-500">{m.awayScore}</span>
                  </div>
                  {/* Action on hover */}
                  <span className="text-[10px] text-zinc-500 group-hover:text-red-400 group-hover:translate-y-1 transition-all mt-3 font-semibold uppercase flex items-center gap-1">
                    <Play className="w-2.5 h-2.5 fill-current" /> Tune In
                  </span>
                </div>

                {/* Away */}
                <div className="flex flex-col items-center flex-1 max-w-[40%] text-center">
                  <span className="text-2xl sm:text-3xl mb-1 filter drop-shadow">{away.logo}</span>
                  <span className="text-sm font-extrabold text-white truncate w-full">{away.name}</span>
                  <span className="text-[10px] text-zinc-500 uppercase font-bold mt-0.5">Away</span>
                </div>
              </div>

              {/* Footer Stat panel */}
              <div className="mt-4 pt-4 border-t border-zinc-800/60 flex items-center justify-between text-xs text-zinc-400">
                <span className="flex items-center gap-1.5 font-medium text-green-400 font-mono">
                  <Users className="w-3.5 h-3.5 text-zinc-500" />
                  {(m.viewerCount / 1000).toFixed(1)}K active streams
                </span>
                <span className="text-[10px] text-zinc-500 tracking-wide truncate max-w-[50%]">
                  Stadium: {home.stadium}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
