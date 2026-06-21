import React, { useState, useEffect } from 'react';
import { User, Match, Team, Player } from '../types';
import { getMatches, getTeams } from '../data/mockData';
import { Search, MonitorPlay, Heart, Trophy, UserCog, LogIn, LogOut, Menu, X, Bell, User as UserIcon } from 'lucide-react';

interface NavbarProps {
  currentView: 'home' | 'standings' | 'watchlist' | 'admin' | 'team' | 'match';
  setCurrentView: (view: 'home' | 'standings' | 'watchlist' | 'admin' | 'team' | 'match') => void;
  selectedTeamId: string | null;
  setSelectedTeamId: (id: string | null) => void;
  selectedMatchId: string | null;
  setSelectedMatchId: (id: string | null) => void;
  user: User | null;
  onSignOut: () => void;
  onOpenAuth: () => void;
}

export default function Navbar({
  currentView,
  setCurrentView,
  selectedTeamId,
  setSelectedTeamId,
  selectedMatchId,
  setSelectedMatchId,
  user,
  onSignOut,
  onOpenAuth,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState<{ matches: Match[]; teams: Team[]; players: { player: Player; team: Team }[] }>({
    matches: [],
    teams: [],
    players: [],
  });

  // Track window scrolled to add background blur (like Netflix)
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update real-time search results
  useEffect(() => {
    if (!searchTerm.trim()) {
      setSearchResults({ matches: [], teams: [], players: [] });
      return;
    }

    const term = searchTerm.toLowerCase();
    const allMatches = getMatches();
    const allTeams = getTeams();

    // Find matches
    const matchedMatches = allMatches.filter(m => {
      const home = allTeams.find(t => t.id === m.homeTeamId)?.name.toLowerCase() || '';
      const away = allTeams.find(t => t.id === m.awayTeamId)?.name.toLowerCase() || '';
      return home.includes(term) || away.includes(term) || m.league.toLowerCase().includes(term);
    });

    // Find teams
    const matchedTeams = allTeams.filter(t => 
      t.name.toLowerCase().includes(term) || t.shortName.toLowerCase().includes(term)
    );

    // Find players
    const matchedPlayers: { player: Player; team: Team }[] = [];
    allTeams.forEach(t => {
      t.squad.forEach(p => {
        if (p.name.toLowerCase().includes(term) || p.nationality.toLowerCase().includes(term)) {
          matchedPlayers.push({ player: p, team: t });
        }
      });
    });

    setSearchResults({ matches: matchedMatches, teams: matchedTeams, players: matchedPlayers });
  }, [searchTerm]);

  const handleSelectTeam = (teamId: string) => {
    setSelectedTeamId(teamId);
    setSearchTerm('');
    setSearchFocused(false);
    setCurrentView('team');
    setMobileMenuOpen(false);
  };

  const handleSelectMatch = (matchId: string) => {
    setSelectedMatchId(matchId);
    setSearchTerm('');
    setSearchFocused(false);
    setCurrentView('match');
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? 'bg-black/95 backdrop-blur-md shadow-lg border-b border-zinc-900/50' : 'bg-gradient-to-b from-black/80 to-transparent'
        }`}
        id="navbar"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Left aligned: Logo and primary navigation links */}
            <div className="flex items-center gap-8">
              <button
                onClick={() => {
                  setCurrentView('home');
                  setSelectedTeamId(null);
                  setSelectedMatchId(null);
                }}
                className="flex items-center gap-1.5 focus:outline-none"
                id="brand-logo-trigger"
              >
                <span className="text-2xl sm:text-3xl font-extrabold tracking-tighter text-white hover:text-red-500 transition-colors">
                  <span className="text-red-600 font-mono">RAI</span> SPORTS
                </span>
              </button>

              <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                <button
                  onClick={() => {
                    setCurrentView('home');
                    setSelectedTeamId(null);
                    setSelectedMatchId(null);
                  }}
                  className={`transition-colors py-1 ${
                    currentView === 'home' ? 'text-red-500 border-b-2 border-red-500' : 'text-zinc-300 hover:text-white'
                  }`}
                  id="nav-home"
                >
                  Home
                </button>
                <button
                  onClick={() => {
                    setCurrentView('standings');
                    setSelectedTeamId(null);
                    setSelectedMatchId(null);
                  }}
                  className={`transition-colors py-1 ${
                    currentView === 'standings' ? 'text-red-500 border-b-2 border-red-500' : 'text-zinc-300 hover:text-white'
                  }`}
                  id="nav-standings"
                >
                  Standings & Teams
                </button>
                {user && (
                  <button
                    onClick={() => {
                      setCurrentView('watchlist');
                      setSelectedTeamId(null);
                      setSelectedMatchId(null);
                    }}
                    className={`transition-colors py-1 ${
                      currentView === 'watchlist' ? 'text-red-500 border-b-2 border-red-500' : 'text-zinc-300 hover:text-white'
                    }`}
                    id="nav-watchlist"
                  >
                    Watchlist
                  </button>
                )}
                {user?.isAdmin && (
                  <button
                    onClick={() => {
                      setCurrentView('admin');
                      setSelectedTeamId(null);
                      setSelectedMatchId(null);
                    }}
                    className={`transition-colors py-1 ${
                      currentView === 'admin' ? 'text-red-500 border-b-2 border-red-500' : 'text-zinc-300 hover:text-white'
                    }`}
                    id="nav-admin"
                  >
                    Admin Panel
                  </button>
                )}
              </nav>
            </div>

            {/* Right aligned: Search panel, notification, and profile controls */}
            <div className="flex items-center gap-4">
              {/* Modern Live Search */}
              <div className="relative hidden sm:block">
                <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border bg-zinc-900 border-zinc-800 transition-all ${searchFocused ? 'w-64 border-red-600/60 ring-1 ring-red-600/30' : 'w-48'}`}>
                  <Search className="w-4 h-4 text-zinc-500 shrink-0" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onFocus={() => setSearchFocused(true)}
                    onBlur={() => setTimeout(() => setSearchFocused(false), 200)}
                    placeholder="Search teams, players..."
                    className="w-full text-xs font-medium text-white placeholder-zinc-500 bg-transparent focus:outline-none"
                    id="search-input-desktop"
                  />
                  {searchTerm && (
                    <button onClick={() => setSearchTerm('')} className="text-zinc-500 hover:text-white">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Instant Search Dropdown */}
                {searchFocused && (searchTerm.trim().length > 0) && (
                  <div className="absolute right-0 mt-2 w-80 bg-zinc-950 border border-zinc-800 rounded-xl shadow-2xl p-3 z-50 max-h-96 overflow-y-auto">
                    {/* Teams */}
                    {searchResults.teams.length > 0 && (
                      <div className="mb-3">
                        <h4 className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider mb-1.5 px-2">Clubs</h4>
                        {searchResults.teams.map(t => (
                          <button
                            key={t.id}
                            onMouseDown={() => handleSelectTeam(t.id)}
                            className="w-full flex items-center justify-between text-left px-2 py-1.5 rounded-lg hover:bg-zinc-900 text-sm text-zinc-200 transition-colors"
                          >
                            <span className="font-semibold">{t.logo} {t.name}</span>
                            <span className="text-[10px] text-zinc-500">{t.stadium}</span>
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Matches */}
                    {searchResults.matches.length > 0 && (
                      <div className="mb-3">
                        <h4 className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider mb-1.5 px-2">Streams & Matches</h4>
                        {searchResults.matches.map(m => {
                          const home = getTeams().find(t => t.id === m.homeTeamId);
                          const away = getTeams().find(t => t.id === m.awayTeamId);
                          return (
                            <button
                              key={m.id}
                              onMouseDown={() => handleSelectMatch(m.id)}
                              className="w-full text-left px-2 py-2 rounded-lg hover:bg-zinc-900 text-sm text-zinc-200 transition-colors"
                            >
                              <div className="flex justify-between items-center font-bold">
                                <span>{home?.shortName} vs {away?.shortName}</span>
                                {m.status === 'LIVE' ? (
                                  <span className="text-[10px] text-red-500 font-bold bg-red-950/40 border border-red-900/60 px-1 rounded">LIVE {m.currentMinute}'</span>
                                ) : (
                                  <span className="text-[10px] text-zinc-500">{m.startTime}</span>
                                )}
                              </div>
                              <span className="text-[10px] text-zinc-500">{m.league}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Players */}
                    {searchResults.players.length > 0 && (
                      <div>
                        <h4 className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider mb-1.5 px-2">Squad Stars</h4>
                        {searchResults.players.map(({ player, team }) => (
                          <button
                            key={player.id}
                            onMouseDown={() => handleSelectTeam(team.id)}
                            className="w-full flex items-center justify-between text-left px-2 py-1.5 rounded-lg hover:bg-zinc-900 text-xs text-zinc-300 transition-colors"
                          >
                            <div>
                              <div className="font-semibold">{player.name} <span className="text-zinc-500">#{player.number}</span></div>
                              <div className="text-[10px] text-zinc-500">{player.position} • {player.nationality}</div>
                            </div>
                            <span className="text-[11px] font-bold text-green-400 bg-green-950 px-1.5 py-0.5 rounded border border-green-900">{player.rating} Rating</span>
                          </button>
                        ))}
                      </div>
                    )}

                    {searchResults.teams.length === 0 && searchResults.matches.length === 0 && searchResults.players.length === 0 && (
                      <div className="text-center py-4 text-xs text-zinc-500">
                        No matches or players found for "{searchTerm}"
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Watchlist Quick Access Button */}
              {user && (
                <button
                  onClick={() => setCurrentView('watchlist')}
                  className="p-2 text-zinc-400 hover:text-red-500 rounded-full transition-colors relative"
                  title="My Watchlist"
                >
                  <Heart className="w-5 h-5" />
                  {user.watchlist.length > 0 && (
                    <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-600 ring-2 ring-zinc-950" />
                  )}
                </button>
              )}

              {/* Login State Trigger Button */}
              {user ? (
                <div className="flex items-center gap-3">
                  {/* Styled Avatar pill */}
                  <div className="flex items-center gap-2 pl-2 pr-1.5 py-1 rounded-full bg-zinc-900 border border-zinc-800">
                    <span className="text-sm">{user.avatar}</span>
                    <span className="hidden leading-none lg:inline-block text-xs font-semibold text-zinc-300">
                      {user.username}
                    </span>
                    <button
                      onClick={onSignOut}
                      className="p-1 text-zinc-500 hover:text-red-500 rounded-full transition-colors"
                      title="Log Out"
                      id="logout-nav-button"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={onOpenAuth}
                  className="flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all shadow-md hover:shadow-red-600/10"
                  id="login-nav-trigger"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Premium Pass</span>
                </button>
              )}

              {/* Mobile navbar hamburger trigger */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 md:hidden text-zinc-400 hover:text-white focus:outline-none"
                id="hamburger-trigger"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile slide-out nav drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-zinc-950 border-t border-zinc-900 animate-slide-down py-4 px-6 space-y-4 shadow-xl">
            {/* Mobile Search input */}
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl border bg-zinc-900 border-zinc-800">
              <Search className="w-4 h-4 text-zinc-500 shrink-0" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search teams or players..."
                className="w-full text-xs text-white placeholder-zinc-500 bg-transparent focus:outline-none"
                id="search-input-mobile"
              />
            </div>

            {/* Mobile results display inline if searched */}
            {searchTerm.trim().length > 0 && (
              <div className="bg-zinc-900/60 rounded-xl p-3 max-h-60 overflow-y-auto space-y-3">
                {searchResults.teams.map(t => (
                  <button key={t.id} onClick={() => handleSelectTeam(t.id)} className="w-full text-left text-xs text-white flex items-center justify-between">
                    <span>{t.logo} {t.name}</span>
                    <span className="text-zinc-500">Club</span>
                  </button>
                ))}
                {searchResults.matches.map(m => {
                  const home = getTeams().find(t => t.id === m.homeTeamId);
                  const away = getTeams().find(t => t.id === m.awayTeamId);
                  return (
                    <button key={m.id} onClick={() => handleSelectMatch(m.id)} className="w-full text-left text-xs mt-1 text-white flex justify-between">
                      <span>{home?.shortName} vs {away?.shortName}</span>
                      <span className="text-red-500 font-bold">{m.status}</span>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="flex flex-col gap-3 font-semibold text-sm">
              <button
                onClick={() => {
                  setCurrentView('home');
                  setSelectedTeamId(null);
                  setSelectedMatchId(null);
                  setMobileMenuOpen(false);
                }}
                className={`py-2 text-left transition-colors flex items-center gap-2 ${currentView === 'home' ? 'text-red-500' : 'text-zinc-300'}`}
              >
                <MonitorPlay className="w-4 h-4" /> Home
              </button>
              <button
                onClick={() => {
                  setCurrentView('standings');
                  setSelectedTeamId(null);
                  setSelectedMatchId(null);
                  setMobileMenuOpen(false);
                }}
                className={`py-2 text-left transition-colors flex items-center gap-2 ${currentView === 'standings' ? 'text-red-500' : 'text-zinc-300'}`}
              >
                <Trophy className="w-4 h-4" /> Standings & Teams
              </button>
              {user && (
                <button
                  onClick={() => {
                    setCurrentView('watchlist');
                    setSelectedTeamId(null);
                    setSelectedMatchId(null);
                    setMobileMenuOpen(false);
                  }}
                  className={`py-2 text-left transition-colors flex items-center gap-2 ${currentView === 'watchlist' ? 'text-red-500' : 'text-zinc-300'}`}
                >
                  <Heart className="w-4 h-4 text-red-500" /> Watchlist ({user.watchlist.length})
                </button>
              )}
              {user?.isAdmin && (
                <button
                  onClick={() => {
                    setCurrentView('admin');
                    setSelectedTeamId(null);
                    setSelectedMatchId(null);
                    setMobileMenuOpen(false);
                  }}
                  className={`py-2 text-left transition-colors flex items-center gap-2 ${currentView === 'admin' ? 'text-red-500' : 'text-zinc-300'}`}
                >
                  <UserCog className="w-4 h-4 text-orange-400" /> Admin Panel
                </button>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
