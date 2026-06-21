import React, { useState, useEffect } from 'react';
import { User, Match } from './types';
import { getMatches, getTeams, getStandings, saveMatches } from './data/mockData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LiveCarousel from './components/LiveCarousel';
import FixturesSection from './components/FixturesSection';
import StandingsTable from './components/StandingsTable';
import TeamPage from './components/TeamPage';
import StreamPlayer from './components/StreamPlayer';
import AdminDashboard from './components/AdminDashboard';
import AuthModal from './components/AuthModal';
import { Sparkles, X, Bell, Trophy, Calendar, Heart, ShieldAlert, Play, HeartHandshake } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'standings' | 'watchlist' | 'admin' | 'team' | 'match'>('home');
  const [selectedTeamId, setSelectedTeamId] = useState<string | null>(null);
  const [selectedMatchId, setSelectedMatchId] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [notifications, setNotifications] = useState<{ id: string; message: string; type: 'info' | 'success' | 'warn' | 'goal' }[]>([]);

  // Match cache for background goal monitoring
  const [prevMatchesState, setPrevMatchesState] = useState<Match[]>([]);

  // Synthesize custom sound for notifications (Referee whistle simulation!)
  const playRefWhistle = (isGoal = false) => {
    try {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtxClass) return;
      const audioCtx = new AudioCtxClass();
      
      const osc1 = audioCtx.createOscillator();
      const osc2 = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      osc1.type = 'sine';
      osc2.type = 'triangle';
      
      const now = audioCtx.currentTime;
      
      if (isGoal) {
        // Double whistle (classic goal sound!)
        osc1.frequency.setValueAtTime(1000, now);
        osc1.frequency.exponentialRampToValueAtTime(1400, now + 0.12);
        osc2.frequency.setValueAtTime(500, now);
        osc2.frequency.exponentialRampToValueAtTime(700, now + 0.12);
        
        gainNode.gain.setValueAtTime(0.08, now);
        gainNode.gain.exponentialRampToValueAtTime(0.005, now + 0.35);
      } else {
        // Soft whistle for general alerts
        osc1.frequency.setValueAtTime(800, now);
        osc1.frequency.exponentialRampToValueAtTime(1000, now + 0.1);
        gainNode.gain.setValueAtTime(0.05, now);
        gainNode.gain.exponentialRampToValueAtTime(0.005, now + 0.2);
      }

      osc1.connect(gainNode);
      osc2.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 0.35);
      osc2.stop(now + 0.35);
    } catch (e) {
      // Ignored for environments restricting initial browser Web Audio triggers
    }
  };

  // Toast notifier helper
  const triggerToast = (message: string, type: 'info' | 'success' | 'warn' | 'goal' = 'info') => {
    const freshId = `notif_${Date.now()}`;
    setNotifications((prev) => [...prev, { id: freshId, message, type }]);
    playRefWhistle(type === 'goal');

    // Automatically dismiss after 4.5 seconds
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== freshId));
    }, 4500);
  };

  // Restore session from cache
  useEffect(() => {
    const current = localStorage.getItem('rai_current_user');
    if (current) {
      setUser(JSON.parse(current));
    }
    
    // Seed matches state initial trigger
    setPrevMatchesState(getMatches());
  }, []);

  // Background monitor loop to alert score updates and goal pushes dynamically
  useEffect(() => {
    const interval = setInterval(() => {
      const freshMatches = getMatches();
      
      if (prevMatchesState.length > 0) {
        freshMatches.forEach((m) => {
          const old = prevMatchesState.find((o) => o.id === m.id);
          if (old && m.status === 'LIVE') {
            const homeTeamObj = getTeams().find(t => t.id === m.homeTeamId);
            const awayTeamObj = getTeams().find(t => t.id === m.awayTeamId);

            if (m.homeScore > old.homeScore) {
              triggerToast(`⚽ GOAL! ${homeTeamObj?.name} score. It's now ${m.homeScore} - ${m.awayScore}!`, 'goal');
            } else if (m.awayScore > old.awayScore) {
              triggerToast(`⚽ GOAL! ${awayTeamObj?.name} score. It's now ${m.homeScore} - ${m.awayScore}!`, 'goal');
            } else if (m.timeline.length > old.timeline.length) {
              // General new event (cards, etc.)
              const lastEv = m.timeline[m.timeline.length - 1];
              if (lastEv && lastEv.type !== 'GOAL' && lastEv.type !== 'KICKOFF') {
                triggerToast(`🔔 Event update: ${lastEv.detail}`, 'info');
              }
            }
          }
        });
      }
      setPrevMatchesState(freshMatches);
    }, 3000);

    return () => clearInterval(interval);
  }, [prevMatchesState]);

  const handleLogin = (loggedUser: User) => {
    setUser(loggedUser);
    triggerToast(`Welcome back, ${loggedUser.username}! Premium streams online.`, 'success');
  };

  const handleSignOut = () => {
    localStorage.removeItem('rai_current_user');
    setUser(null);
    setCurrentView('home');
    setSelectedMatchId(null);
    setSelectedTeamId(null);
    triggerToast('Signed out of Rai Premium channel successfully.', 'info');
  };

  const handleToggleWatchlist = (matchId: string) => {
    if (!user) {
      setIsAuthOpen(true);
      return;
    }

    const updatedWatchlist = user.watchlist.includes(matchId)
      ? user.watchlist.filter((id) => id !== matchId)
      : [...user.watchlist, matchId];

    const updatedUser = { ...user, watchlist: updatedWatchlist };
    setUser(updatedUser);
    localStorage.setItem('rai_current_user', JSON.stringify(updatedUser));

    // Update inside registered list
    const registered = localStorage.getItem('rai_registered_users');
    if (registered) {
      const usersList: User[] = JSON.parse(registered);
      const idx = usersList.findIndex((u) => u.email === user.email);
      if (idx !== -1) {
        usersList[idx].watchlist = updatedWatchlist;
        localStorage.setItem('rai_registered_users', JSON.stringify(usersList));
      }
    }

    triggerToast(
      user.watchlist.includes(matchId) ? 'Match removed from watchlist.' : '⭐ Added to your watchlist!',
      'success'
    );
  };

  const activeMatches = getMatches();
  const liveMatches = activeMatches.filter((m) => m.status === 'LIVE');
  const upcomingMatches = activeMatches.filter((m) => m.status === 'UPCOMING');

  const featuredMatch = activeMatches.find((m) => m.isFeatured === true) || liveMatches[0] || activeMatches[0];
  const featuredHome = featuredMatch ? getTeams().find((t) => t.id === featuredMatch.homeTeamId) : null;
  const featuredAway = featuredMatch ? getTeams().find((t) => t.id === featuredMatch.awayTeamId) : null;

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col justify-between selection:bg-red-600 selection:text-white" id="rai-app-layout">
      {/* Dynamic Glass Navbar top row */}
      <Navbar
        currentView={currentView}
        setCurrentView={setCurrentView}
        selectedTeamId={selectedTeamId}
        setSelectedTeamId={setSelectedTeamId}
        selectedMatchId={selectedMatchId}
        setSelectedMatchId={setSelectedMatchId}
        user={user}
        onSignOut={handleSignOut}
        onOpenAuth={() => setIsAuthOpen(true)}
      />

      {/* Floating System Ticker Alerts queue */}
      <div className="fixed top-24 right-4 z-50 space-y-3 w-full max-w-sm px-4" id="notifications-shelf">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`flex items-start justify-between gap-3 p-4 border rounded-2xl shadow-2xl animate-fade-in backdrop-blur-md ${
              n.type === 'goal'
                ? 'bg-red-950/95 border-red-800 text-red-100 ring-2 ring-red-600/30'
                : n.type === 'success'
                ? 'bg-zinc-900/95 border-emerald-800 text-zinc-100'
                : 'bg-zinc-950/95 border-zinc-800 text-zinc-200'
            }`}
          >
            <div className="flex gap-2.5 items-start text-xs font-semibold">
              <span className="text-sm">
                {n.type === 'goal' ? '⚽' : n.type === 'success' ? '🛡️' : '📢'}
              </span>
              <div>
                <span className="font-extrabold text-[10px] uppercase tracking-wider text-red-500 block">
                  Broadcast alert
                </span>
                <p className="mt-0.5 leading-relaxed font-semibold">{n.message}</p>
              </div>
            </div>
            <button
              onClick={() => setNotifications((prev) => prev.filter((item) => item.id !== n.id))}
              className="p-1 hover:bg-zinc-900/50 rounded-lg text-zinc-500 hover:text-white transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* Main page view containers - Generous top spacing to offset absolute header */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 space-y-12">
        {currentView === 'home' && (
          <div className="space-y-12 animate-fade-in" id="view-home">
            <Hero
              featuredMatch={featuredMatch}
              homeTeam={featuredHome || null}
              awayTeam={featuredAway || null}
              user={user}
              onWatch={(id) => {
                setSelectedMatchId(id);
                setCurrentView('match');
              }}
              onToggleWatchlist={handleToggleWatchlist}
              onOpenAuth={() => setIsAuthOpen(true)}
            />

            {/* Live Matches section */}
            <LiveCarousel
              liveMatches={liveMatches}
              teams={getTeams()}
              onWatch={(id) => {
                setSelectedMatchId(id);
                setCurrentView('match');
              }}
            />

            {/* Fixtures scheduling center */}
            <FixturesSection
              matches={activeMatches}
              teams={getTeams()}
              onWatch={(id) => {
                setSelectedMatchId(id);
                setCurrentView('match');
              }}
              onNotifyUpcoming={(matchDesc) => {
                triggerToast(`🔔 Reminded set! We'll notify you when "${matchDesc}" stream turns online.`, 'success');
              }}
            />
          </div>
        )}

        {currentView === 'standings' && (
          <div className="animate-fade-in py-4" id="view-standings">
            <StandingsTable
              standings={getStandings()}
              teams={getTeams()}
              onSelectTeam={(id) => {
                setSelectedTeamId(id);
                setCurrentView('team');
              }}
            />
          </div>
        )}

        {currentView === 'watchlist' && (
          <div className="space-y-6 animate-fade-in py-4" id="view-watchlist">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white uppercase flex items-center gap-2">
                <Heart className="w-5 h-5 text-red-500 fill-current" />
                My Premium Watchlist
              </h2>
              <p className="text-xs text-zinc-400 mt-1">Easily follow and access your bookmarked matches in one custom tier.</p>
            </div>

            {(!user || user.watchlist.length === 0) ? (
              <div className="text-center py-16 bg-zinc-900/10 border border-zinc-900 border-dashed rounded-2xl">
                <HeartHandshake className="w-10 h-10 text-zinc-600 mx-auto mb-3" />
                <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-widest">Your Watchlist Is Empty</h3>
                <p className="text-xs text-zinc-500 mt-1">Bookmark any upcoming or finished game stream so you can quick-tune later.</p>
                <button
                  onClick={() => setCurrentView('home')}
                  className="mt-5 inline-flex items-center gap-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white font-bold text-xs py-2 px-4 rounded-xl transition-all"
                >
                  <Play className="w-3.5 h-3.5" /> Back to streams lineup
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activeMatches
                  .filter((m) => user.watchlist.includes(m.id))
                  .map((m) => {
                    const home = getTeams().find((t) => t.id === m.homeTeamId);
                    const away = getTeams().find((t) => t.id === m.awayTeamId);
                    if (!home || !away) return null;

                    return (
                      <div
                        key={m.id}
                        className="bg-zinc-950 border border-zinc-900 rounded-2xl p-5 hover:border-zinc-800 transition-all flex flex-col justify-between"
                      >
                        <div className="flex items-center justify-between text-[10px] mb-3">
                          <span className="text-zinc-500 font-bold uppercase">{m.league}</span>
                          <span className={`font-mono font-bold ${m.status === 'LIVE' ? 'text-red-500' : 'text-zinc-500'}`}>
                            {m.status}
                          </span>
                        </div>

                        <div className="flex justify-between items-center py-2">
                          <div className="flex items-center gap-1.5 font-bold text-sm text-white">
                            <span>{home.logo}</span>
                            <span>{home.shortName}</span>
                          </div>
                          <span className="text-xs text-zinc-500 font-bold">vs</span>
                          <div className="flex items-center gap-1.5 font-bold text-sm text-white">
                            <span>{away.shortName}</span>
                            <span>{away.logo}</span>
                          </div>
                        </div>

                        <div className="mt-4 pt-3 border-t border-zinc-900/45 flex items-center justify-between">
                          <button
                            onClick={() => {
                              setSelectedMatchId(m.id);
                              setCurrentView('match');
                            }}
                            className="bg-red-600 hover:bg-red-700 text-white text-[10px] font-black uppercase px-3 py-1.5 rounded-lg flex items-center gap-1"
                          >
                            <Play className="w-3 h-3 fill-current" /> Tune In
                          </button>

                          <button
                            onClick={() => handleToggleWatchlist(m.id)}
                            className="text-[10px] text-zinc-500 hover:text-red-400 font-bold"
                          >
                            Remove Bookmark
                          </button>
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}
          </div>
        )}

        {currentView === 'team' && selectedTeamId && (
          <div className="animate-fade-in" id="view-team-portal">
            <TeamPage
              teamId={selectedTeamId}
              onBack={() => {
                setCurrentView('standings');
              }}
              onWatchMatch={(id) => {
                setSelectedMatchId(id);
                setCurrentView('match');
              }}
            />
          </div>
        )}

        {currentView === 'match' && selectedMatchId && (
          <div className="animate-fade-in" id="view-matcher-player">
            <StreamPlayer
              matchId={selectedMatchId}
              user={user}
              onOpenAuth={() => setIsAuthOpen(true)}
              onToggleWatchlist={handleToggleWatchlist}
            />
          </div>
        )}

        {currentView === 'admin' && user?.isAdmin && (
          <div className="animate-fade-in" id="view-admin-dashboard">
            <AdminDashboard
              onNotifyAdminAction={(text) => {
                triggerToast(text, 'success');
              }}
            />
          </div>
        )}
      </main>

      {/* Auth Modal overlay registration element */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLogin={handleLogin}
      />

      {/* Styled Footer row modeled closely to Netflix copyright aesthetics */}
      <footer className="w-full bg-[#030303] border-t border-zinc-900 py-12 px-4 sm:px-6 lg:px-8 mt-16" id="app-footer">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <span className="text-xl font-extrabold tracking-tighter text-white">
              <span className="text-red-600 font-mono">RAI</span> SPORTS
            </span>
            <p className="mt-4 text-xs text-zinc-500 leading-relaxed font-semibold">
              Premium football online streaming node. Broadcasters of the highest caliber Calcio tournaments, Serie A games, and European UEFA matches with next-generation interactive timelines.
            </p>
          </div>

          <div>
            <h4 className="text-[11px] uppercase tracking-wider text-zinc-400 font-bold mb-4">Tournaments Supported</h4>
            <div className="flex flex-col gap-2.5 text-xs text-zinc-500 font-semibold">
              <span>🇮🇹 Serie A Enilive</span>
              <span>🇪🇺 UEFA Champions League</span>
              <span>🇬🇧 English Premier League</span>
              <span>🌎 FIFA World Championship</span>
            </div>
          </div>

          <div>
            <h4 className="text-[11px] uppercase tracking-wider text-zinc-400 font-bold mb-4">Features List</h4>
            <div className="flex flex-col gap-2.5 text-xs text-zinc-500 font-semibold">
              <span>Live Commentator Feed</span>
              <span>SVG Formations Radar Pitch</span>
              <span>Automatic Score Alert push</span>
              <span>Spectators Live Chatroom</span>
            </div>
          </div>

          <div>
            <h4 className="text-[11px] uppercase tracking-wider text-zinc-400 font-bold mb-4">Platform Info</h4>
            <div className="flex flex-col gap-2.5 text-xs text-zinc-500 font-medium">
              <span>Current Time: 2026 UTC</span>
              <span>License: SPDX-Apache-2.0</span>
              <span className="text-zinc-600">Disclaimer: Animated mock tactical game stream visualizer. No commercial video feeds copyrighted.</span>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto border-t border-zinc-900 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-[10px] text-zinc-600 font-bold tracking-wider uppercase gap-4">
          <p>© 2026 RAI SPORTS CHANNELS. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="hover:text-zinc-400 cursor-pointer">Terms of Pass</span>
            <span>•</span>
            <span className="hover:text-zinc-400 cursor-pointer">Privacy Center</span>
            <span>•</span>
            <span className="hover:text-zinc-400 cursor-pointer">Admin Gate</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
