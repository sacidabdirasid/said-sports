import React from 'react';
import { Team, Match } from '../types';
import { MOCK_TEAMS, getMatches } from '../data/mockData';
import { ArrowLeft, User, MapPin, Award, Calendar, Sparkles, Shield, ChevronRight } from 'lucide-react';

interface TeamPageProps {
  teamId: string;
  onBack: () => void;
  onWatchMatch: (matchId: string) => void;
}

export default function TeamPage({ teamId, onBack, onWatchMatch }: TeamPageProps) {
  const team = MOCK_TEAMS.find((t) => t.id === teamId);
  if (!team) {
    return (
      <div className="text-center py-20 bg-zinc-950 text-white">
        <ArrowLeft className="w-5 h-5 cursor-pointer mx-auto mb-4" onClick={onBack} />
        <p className="text-zinc-400">Team portfolio not found.</p>
      </div>
    );
  }

  // Find all matches featuring this team
  const allMatches = getMatches();
  const teamMatches = allMatches.filter((m) => m.homeTeamId === teamId || m.awayTeamId === teamId);

  // Group squad by position categories
  const goalkeepers = team.squad.filter((p) => p.position === 'Goalkeeper');
  const defenders = team.squad.filter((p) => p.position === 'Defender');
  const midfielders = team.squad.filter((p) => p.position === 'Midfielder');
  const forwards = team.squad.filter((p) => p.position === 'Forward');

  const renderSquadList = (players: typeof team.squad, title: string) => {
    if (players.length === 0) return null;
    return (
      <div className="space-y-3">
        <h3 className="text-xs uppercase font-extrabold tracking-wider text-zinc-500 border-b border-zinc-900 pb-1.5">
          {title} ({players.length})
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {players.map((p) => (
            <div
              key={p.id}
              className="bg-zinc-950 border border-zinc-900 rounded-xl p-4 flex items-center justify-between hover:border-zinc-800 transition-colors"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded bg-zinc-900 text-zinc-400 text-[10px] font-mono font-bold border border-zinc-800">
                    {p.number}
                  </span>
                  <span className="font-bold text-white text-sm">{p.name}</span>
                </div>
                <div className="text-[10px] text-zinc-400 font-medium">
                  {p.nationality} • {p.position}
                </div>
                {(p.goals > 0 || p.assists > 0) && (
                  <div className="text-[10px] text-red-400 font-bold bg-red-950/20 inline-block px-1.5 py-0.5 rounded border border-red-900/30">
                    ⚽ {p.goals} Goals • {p.assists} Assists
                  </div>
                )}
              </div>

              {/* Dynamic Rating badge */}
              <div className="flex flex-col items-center justify-center p-2 rounded-lg bg-zinc-900 border border-zinc-800 shrink-0 w-12 text-center">
                <span className="text-emerald-400 font-mono font-black text-xs">{p.rating}</span>
                <span className="text-[8px] text-zinc-500 uppercase font-bold tracking-widest mt-0.5">OVR</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8" id={`team-portal-${team.id}`}>
      {/* Back button and title */}
      <div className="flex items-center gap-4">
        <button
          onClick={onBack}
          className="p-2 bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white rounded-xl transition-all"
          id="back-to-home-from-team"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <span className="text-[10px] sm:text-xs font-bold text-red-500 uppercase tracking-widest">
            Calcio Club Portals
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <span>{team.logo} {team.name} Portfolio</span>
          </h1>
        </div>
      </div>

      {/* Hero Showcase Grid about club */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Card: Fast Bio stats */}
        <div className="lg:col-span-1 bg-zinc-950 border border-zinc-900 rounded-2xl p-6 space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-4xl shadow">
              {team.logo}
            </div>
            <div>
              <h2 className="text-xl font-black text-white">{team.name}</h2>
              <span className="text-xs text-zinc-500">Short Code: {team.shortName}</span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
            {team.description}
          </p>

          <div className="border-t border-zinc-900 pt-5 space-y-4 text-xs font-semibold text-zinc-400">
            <div className="flex items-center justify-between py-1 border-b border-zinc-900/40">
              <span className="flex items-center gap-1.5 font-medium"><MapPin className="w-3.5 h-3.5" /> Stadium</span>
              <span className="text-white">{team.stadium}</span>
            </div>
            <div className="flex items-center justify-between py-1 border-b border-zinc-900/40">
              <span className="flex items-center gap-1.5 font-medium"><User className="w-3.5 h-3.5" /> Manager</span>
              <span className="text-white">{team.manager}</span>
            </div>
            <div className="flex items-center justify-between py-1 border-b border-zinc-900/40">
              <span className="flex items-center gap-1.5 font-medium"><Calendar className="w-3.5 h-3.5" /> Founded</span>
              <span className="text-white">{team.founded}</span>
            </div>
            <div className="flex items-center justify-between py-1">
              <span className="flex items-center gap-1.5 font-medium"><Award className="w-3.5 h-3.5" /> Club Form</span>
              <div className="flex gap-1">
                {team.form.map((outcome, fIdx) => (
                  <span
                    key={fIdx}
                    className={`px-1.5 py-0.5 rounded text-[8px] font-mono font-bold uppercase ${
                      outcome === 'W' ? 'bg-green-950 text-green-400 border border-green-900/40' : outcome === 'D' ? 'bg-zinc-900 text-zinc-400' : 'bg-red-950 text-red-400 border border-red-900/40'
                    }`}
                  >
                    {outcome}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Card: Dynamic fixtures lists */}
        <div className="lg:col-span-2 bg-zinc-950 border border-zinc-900 rounded-2xl p-6">
          <h2 className="text-lg font-extrabold text-white uppercase border-b border-zinc-900 pb-3 mb-4 flex items-center gap-1.5">
            <Shield className="w-5 h-5 text-red-500" /> Matches Portfolio
          </h2>

          <div className="space-y-4 max-h-72 overflow-y-auto pr-1">
            {teamMatches.length === 0 ? (
              <p className="text-xs text-zinc-500 py-4 text-center">No broadcast matches registered yet for {team.name}.</p>
            ) : (
              teamMatches.map((m) => {
                const home = MOCK_TEAMS.find((t) => t.id === m.homeTeamId);
                const away = MOCK_TEAMS.find((t) => t.id === m.awayTeamId);
                const isHome = m.homeTeamId === teamId;

                return (
                  <div
                    key={m.id}
                    onClick={() => onWatchMatch(m.id)}
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 bg-zinc-900/40 hover:bg-zinc-900 rounded-xl border border-zinc-900 hover:border-zinc-800 transition-all cursor-pointer group"
                  >
                    <div className="space-y-1">
                      <div className="text-[9px] uppercase font-bold tracking-widest text-zinc-500">{m.league}</div>
                      <div className="text-sm font-bold text-zinc-100">
                        {isHome ? `vs ${away?.name}` : `@ ${home?.name}`}
                      </div>
                      <div className="text-[10px] text-zinc-500 font-medium">{m.startTime}</div>
                    </div>

                    <div className="flex items-center gap-3 mt-3 sm:mt-0">
                      {m.status === 'LIVE' ? (
                        <span className="px-2.5 py-1 text-[10px] font-black uppercase text-red-500 bg-red-950 border border-red-900 rounded-lg animate-pulse">
                          LIVE NOW
                        </span>
                      ) : m.status === 'FINISHED' ? (
                        <span className="px-2.5 py-1 text-xs font-mono font-extrabold text-white bg-zinc-800 rounded-lg border border-zinc-700">
                          {m.homeScore} - {m.awayScore}
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 text-[10px] font-bold text-amber-400 bg-amber-950/40 border border-amber-900/40 rounded-lg uppercase">
                          UPCOMING
                        </span>
                      )}
                      <ChevronRight className="w-5 h-5 text-zinc-600 group-hover:text-white transition-colors" />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Squad representation section */}
      <div className="bg-zinc-950/20 border border-zinc-900 rounded-2xl p-6 sm:p-8 space-y-8">
        <div className="flex items-center justify-between border-b border-zinc-900 pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-400" />
              Roster & Stars Rating
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              Complete professional list of players, tactics numbers, rating card systems, and season achievements.
            </p>
          </div>
        </div>

        <div className="space-y-8">
          {renderSquadList(goalkeepers, 'Goalkeepers')}
          {renderSquadList(defenders, 'Defenders')}
          {renderSquadList(midfielders, 'Midfielders')}
          {renderSquadList(forwards, 'Forwards')}
        </div>
      </div>
    </div>
  );
}
