import React from 'react';
import { Match, Team, User } from '../types';
import { Play, Plus, Check, Info, Users, Radio } from 'lucide-react';

interface HeroProps {
  featuredMatch: Match | null;
  homeTeam: Team | null;
  awayTeam: Team | null;
  user: User | null;
  onWatch: (matchId: string) => void;
  onToggleWatchlist: (matchId: string) => void;
  onOpenAuth: () => void;
}

export default function Hero({
  featuredMatch,
  homeTeam,
  awayTeam,
  user,
  onWatch,
  onToggleWatchlist,
  onOpenAuth,
}: HeroProps) {
  if (!featuredMatch || !homeTeam || !awayTeam) {
    return (
      <div className="h-[70vh] bg-zinc-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-t-red-600 border-zinc-800 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-zinc-400 font-medium">Preparing Premium Showcase...</p>
        </div>
      </div>
    );
  }

  const inWatchlist = user?.watchlist.includes(featuredMatch.id) || false;

  const handleWatchlistClick = () => {
    if (!user) {
      onOpenAuth();
      return;
    }
    onToggleWatchlist(featuredMatch.id);
  };

  return (
    <section className="relative w-full h-[65vh] sm:h-[80vh] flex items-end overflow-hidden" id="hero-section">
      {/* Immersive Stadium Wallpaper background with heavy vignette overlays */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-black/70 z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-transparent to-zinc-950/20 z-10" />
        {/* Animated grid ambient effect resembling TV broadcast */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,18,18,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(18,18,18,0.1)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none z-10 opacity-30" />
        
        {/* Custom sports pitch color aesthetic */}
        <div className="w-full h-full bg-slate-900 flex items-center justify-center opacity-60">
          <div className="relative w-full h-full bg-gradient-to-br from-emerald-950/40 via-zinc-900 to-red-950/20 flex items-center justify-center">
            {/* Massive background stadium pitch center-circle mockup */}
            <div className="absolute w-[45rem] h-[45rem] border border-zinc-800/20 rounded-full flex items-center justify-center">
              <div className="w-[20rem] h-[20rem] border border-zinc-800/20 rounded-full" />
            </div>
            {/* Visual stadium floodlight background simulation */}
            <div className="absolute top-10 left-10 w-96 h-96 bg-red-600/5 rounded-full blur-[100px]" />
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-600/5 rounded-full blur-[100px]" />
          </div>
        </div>
      </div>

      {/* Floating Team Brand Badges (Action-Ready visual) */}
      <div className="absolute top-1/3 right-10 lg:right-24 z-20 hidden md:flex items-center gap-6 animate-pulse-slow">
        <div className="flex flex-col items-center">
          <div className="w-20 h-20 rounded-2xl bg-zinc-900/80 border border-zinc-800 backdrop-blur flex items-center justify-center text-4xl shadow-2xl">
            {homeTeam.logo}
          </div>
          <span className="text-zinc-400 text-xs font-bold mt-2 uppercase tracking-wide">{homeTeam.shortName}</span>
        </div>
        <div className="text-zinc-500 font-extrabold text-2xl font-mono">VS</div>
        <div className="flex flex-col items-center">
          <div className="w-20 h-20 rounded-2xl bg-zinc-900/80 border border-zinc-800 backdrop-blur flex items-center justify-center text-4xl shadow-2xl">
            {awayTeam.logo}
          </div>
          <span className="text-zinc-400 text-xs font-bold mt-2 uppercase tracking-wide">{awayTeam.shortName}</span>
        </div>
      </div>

      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-20">
        {/* Category Match Badge */}
        <div className="flex items-center gap-3 mb-4">
          <span className="flex items-center gap-1.5 px-3 py-1 font-bold tracking-wider text-[11px] text-white uppercase bg-red-600 rounded-full shadow-lg shadow-red-600/20" id="broadcast-pill">
            <Radio className="w-3.5 h-3.5-animate-pulse animate-pulse shrink-0" />
            Live Broadcast
          </span>
          <span className="px-3 py-1 font-semibold text-[11px] text-zinc-300 uppercase tracking-widest bg-zinc-900/80 border border-zinc-800/80 rounded-full">
            {featuredMatch.league}
          </span>
          {featuredMatch.status === 'LIVE' && (
            <span className="animate-pulse bg-green-500 text-black text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase">
              Min {featuredMatch.currentMinute}'
            </span>
          )}
        </div>

        {/* Big Game Title */}
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tighter text-white mb-3 max-w-3xl leading-tight">
          {homeTeam.name} <span className="text-red-500 text-3xl sm:text-5xl font-mono font-bold mx-1">{featuredMatch.homeScore}</span>
          <span className="text-zinc-500 font-normal text-xl sm:text-3xl mx-2">vs</span>
          {awayTeam.name} <span className="text-red-500 text-3xl sm:text-5xl font-mono font-bold mx-1">{featuredMatch.awayScore}</span>
        </h1>

        {/* Stadium details / viewer stats */}
        <div className="flex items-center gap-4 text-xs font-medium text-zinc-400 mb-6 flex-wrap">
          <span className="flex items-center gap-1">
            <Users className="w-3.5 h-3.5 text-zinc-500" />
            {featuredMatch.viewerCount > 0 ? (
              <span className="text-green-400 font-mono">{(featuredMatch.viewerCount / 1000).toFixed(0)}K Watching Now</span>
            ) : (
              <span>Spectators Welcome</span>
            )}
          </span>
          <span>•</span>
          <span>Pitch: {homeTeam.stadium}</span>
          <span>•</span>
          <span>Referee Manager: {homeTeam.manager}</span>
        </div>

        {/* Short tactical narrative */}
        <p className="text-sm sm:text-base text-zinc-300 max-w-2xl mb-8 leading-relaxed font-normal">
          {featuredMatch.description}
        </p>

        {/* Direct Action buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
          <button
            onClick={() => onWatch(featuredMatch.id)}
            className="flex items-center justify-center gap-2 bg-white hover:bg-zinc-200 text-black font-extrabold text-sm px-8 py-4 rounded-xl transition-all shadow-xl hover:scale-105"
            id="featured-play-button"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>Watch Live Stream</span>
          </button>

          <button
            onClick={handleWatchlistClick}
            className="flex items-center justify-center gap-2 bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-800 text-white font-bold text-sm px-6 py-4 rounded-xl transition-all"
            id="featured-watchlist-button"
          >
            {inWatchlist ? (
              <>
                <Check className="w-4 h-4 text-green-500" />
                <span>My Watchlisted</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                <span>Add to Watchlist</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
