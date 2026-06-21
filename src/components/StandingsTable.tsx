import React from 'react';
import { LeagueStanding, Team } from '../types';
import { Trophy, ArrowUpRight, TrendingUp } from 'lucide-react';

interface StandingsTableProps {
  standings: LeagueStanding[];
  teams: Team[];
  onSelectTeam: (teamId: string) => void;
}

export default function StandingsTable({ standings, teams, onSelectTeam }: StandingsTableProps) {
  // Sort standings automatically by Points, then Goal Difference, then Goals For just in case
  const sortedStandings = [...standings].sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    if (b.goalDifference !== a.goalDifference) return b.goalDifference - a.goalDifference;
    return b.goalsFor - a.goalsFor;
  });

  return (
    <div className="space-y-6" id="standings-table">
      <div>
        <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white uppercase flex items-center gap-2">
          <Trophy className="w-5 h-5 text-[#FFD700]" />
          Serie A Standings & Portal
        </h2>
        <p className="text-xs text-zinc-400 mt-1">
          Click any Calcio club to open their dedicated Team Portal, read histories, and inspect squad player ratings.
        </p>
      </div>

      <div className="overflow-x-auto bg-zinc-950/80 border border-zinc-900 rounded-2xl shadow-xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-zinc-900 text-zinc-500 text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-zinc-900/10">
              <th className="py-4 px-4 text-center w-12">Pos</th>
              <th className="py-4 px-4">Club</th>
              <th className="py-4 px-3 text-center">P</th>
              <th className="py-4 px-3 text-center hidden sm:table-cell">W</th>
              <th className="py-4 px-3 text-center hidden sm:table-cell">D</th>
              <th className="py-4 px-3 text-center hidden sm:table-cell">L</th>
              <th className="py-4 px-3 text-center hidden md:table-cell">GD</th>
              <th className="py-4 px-3 text-center">Pts</th>
              <th className="py-4 px-4 text-center whitespace-nowrap">Recent Form</th>
            </tr>
          </thead>
          <tbody className="text-xs sm:text-sm text-zinc-300 font-medium">
            {sortedStandings.map((row, index) => {
              const team = teams.find((t) => t.id === row.teamId);
              const rank = index + 1;
              const isUCL = rank <= 3; // Top 3 UCL highlights

              return (
                <tr
                  key={row.teamId}
                  onClick={() => onSelectTeam(row.teamId)}
                  className="border-b border-zinc-900/60 hover:bg-zinc-900/40 cursor-pointer group transition-colors"
                >
                  {/* Position ranking with custom tag */}
                  <td className="py-4 px-4 text-center">
                    <span
                      className={`inline-flex items-center justify-center w-6 h-6 rounded-md font-mono font-bold text-xs ${
                        isUCL ? 'bg-indigo-950/80 text-blue-400 border border-indigo-900' : 'bg-zinc-900 text-zinc-400'
                      }`}
                    >
                      {rank}
                    </span>
                  </td>

                  {/* Club details with clickable portal hover */}
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <span className="text-xl filter drop-shadow">{row.teamLogo}</span>
                      <div>
                        <div className="font-bold text-zinc-100 flex items-center gap-1 group-hover:text-red-500 transition-colors">
                          {row.teamName}
                          <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-red-500" />
                        </div>
                        {team && (
                          <div className="text-[10px] text-zinc-500 font-normal">Arena: {team.stadium}</div>
                        )}
                      </div>
                    </div>
                  </td>

                  {/* Match records */}
                  <td className="py-4 px-3 text-center font-mono text-zinc-400">{row.played}</td>
                  <td className="py-4 px-3 text-center font-mono hidden sm:table-cell">{row.won}</td>
                  <td className="py-4 px-3 text-center font-mono hidden sm:table-cell">{row.drawn}</td>
                  <td className="py-4 px-3 text-center font-mono hidden sm:table-cell">{row.lost}</td>

                  {/* Goal Difference breakdown */}
                  <td className="py-4 px-3 text-center font-mono hidden md:table-cell">
                    <span className={row.goalDifference > 0 ? 'text-green-400' : row.goalDifference < 0 ? 'text-red-400' : 'text-zinc-500'}>
                      {row.goalDifference > 0 ? `+${row.goalDifference}` : row.goalDifference}
                    </span>
                  </td>

                  {/* Points tally */}
                  <td className="py-4 px-3 text-center">
                    <span className="font-mono font-extrabold text-white text-sm bg-zinc-900/70 border border-zinc-800/80 px-2.5 py-1 rounded">
                      {row.points}
                    </span>
                  </td>

                  {/* Form Circles */}
                  <td className="py-4 px-4">
                    <div className="flex items-center justify-center gap-1">
                      {row.form.map((outcome, fIdx) => (
                        <span
                          key={fIdx}
                          className={`inline-flex items-center justify-center w-5 h-5 rounded-full font-mono text-[9px] font-bold ${
                            outcome === 'W'
                              ? 'bg-green-950 text-green-400 border border-green-900'
                              : outcome === 'D'
                              ? 'bg-zinc-800 text-zinc-400 border border-zinc-700'
                              : 'bg-red-950 text-red-400 border border-red-900'
                          }`}
                          title={outcome === 'W' ? 'Won' : outcome === 'D' ? 'Drawn' : 'Lost'}
                        >
                          {outcome}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* UCL qualification legend indicator */}
      <div className="flex items-center gap-2 p-3 bg-indigo-950/20 border border-indigo-900/40 rounded-xl max-w-md">
        <TrendingUp className="w-4 h-4 text-blue-400 shrink-0" />
        <span className="text-[10px] text-zinc-400 font-medium">
          Positions <span className="text-blue-400 font-bold">1st, 2nd, 3rd</span> automatically qualify for the prestigious UCL Championship group slots.
        </span>
      </div>
    </div>
  );
}
