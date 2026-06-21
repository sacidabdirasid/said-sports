import React, { useState, useEffect, useRef } from 'react';
import { Match, Team, ChatMessage, TimelineEvent, Player, User } from '../types';
import { MOCK_TEAMS, getChats, saveChat, getMatches, saveMatches } from '../data/mockData';
import { Play, Pause, Volume2, Maximize2, Send, Users, ShieldAlert, Sparkles, Plus, Check } from 'lucide-react';

interface StreamPlayerProps {
  matchId: string;
  user: User | null;
  onOpenAuth: () => void;
  onToggleWatchlist: (matchId: string) => void;
}

const CHAT_SIM_SAMPLE_MESSAGES = [
  "Incredible play! The tempo of this match is insane.",
  "Referee needs glasses! That was clearly a tactical block.",
  "What a run! Leão is unstoppable when he gets space.",
  "Solid block in defense! Clear MOTM performance.",
  "We are dominating possession, need to shoot more!",
  "Goleador! That finish was purely world class.",
  "Substitution makes perfect sense, our midfield looked tired.",
  "Juve's defensive lock is absolutely legendary.",
  "Forza Napoli! Conte has built a tactical machine.",
  "Real Madrid's wing speed is scary on the counter."
];

export default function StreamPlayer({ matchId, user, onOpenAuth, onToggleWatchlist }: StreamPlayerProps) {
  const [match, setMatch] = useState<Match | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [volume, setVolume] = useState(80);
  const [activeTab, setActiveTab] = useState<'stats' | 'lineup' | 'timeline'>('stats');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [typedMessage, setTypedMessage] = useState('');
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Animated Pitch simulation states
  const [ballX, setBallX] = useState(150);
  const [ballY, setBallY] = useState(100);
  const [ballMovingTo, setBallMovingTo] = useState<'HOME' | 'AWAY' | 'CENTER'>('CENTER');
  const [simText, setSimText] = useState('Kickoff!');

  const playerRef = useRef<HTMLDivElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Load and subscribe to localized match updates
  useEffect(() => {
    const loadMatchData = () => {
      const allMatches = getMatches();
      const current = allMatches.find(m => m.id === matchId);
      if (current) {
        setMatch(current);
      }
    };

    loadMatchData();
    // Poll updates every 2 seconds to make sure scores and timeline reflect admin panel immediately
    const pollInterval = setInterval(loadMatchData, 2000);
    return () => clearInterval(pollInterval);
  }, [matchId]);

  // Load chat logs on entry
  useEffect(() => {
    setChatMessages(getChats(matchId));
  }, [matchId]);

  // Handle continuous auto-scroll for live chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  // Match ball dynamic simulation loop (Simulate game dot moves!)
  useEffect(() => {
    if (!isPlaying || match?.status !== 'LIVE') return;

    const timer = setInterval(() => {
      const randomTrigger = Math.random();
      let nextX = Math.round(50 + Math.random() * 200);
      let nextY = Math.round(30 + Math.random() * 140);
      
      setBallX(nextX);
      setBallY(nextY);

      if (randomTrigger < 0.25) {
        setSimText(`${match?.league} live play - Heavy pressure inside center circle.`);
      } else if (randomTrigger < 0.5) {
        setSimText(`Pass completed! Deep building setup out wide.`);
      } else if (randomTrigger < 0.75) {
        setSimText("Shot! Hammered wide by the forward rating.");
      } else {
        setSimText("Interception! Quick counter-attack transition started.");
      }
    }, 4500);

    return () => clearInterval(timer);
  }, [isPlaying, match]);

  // Live Chat Automator Simulation (Fills community comments dynamically!)
  useEffect(() => {
    if (match?.status !== 'LIVE') return;

    const interval = setInterval(() => {
      const randomMsg = CHAT_SIM_SAMPLE_MESSAGES[Math.floor(Math.random() * CHAT_SIM_SAMPLE_MESSAGES.length)];
      const randomEmoji = ['⚽', '🔥', '👏', '💥', '👀', '🤐'][Math.floor(Math.random() * 6)];
      const randomUsername = `CalcioFan_${Math.floor(Math.random() * 900 + 100)}`;
      
      const newComment: ChatMessage = {
        id: `sim_${Date.now()}`,
        username: randomUsername,
        avatar: randomEmoji,
        message: randomMsg,
        timestamp: `${new Date().getHours().toString().padStart(2, '0')}:${new Date().getMinutes().toString().padStart(2, '0')}`,
        isPremium: Math.random() > 0.7
      };

      setChatMessages(prev => {
        const updated = [...prev, newComment].slice(-40); // Keep last 40 comments
        saveChat(matchId, updated);
        return updated;
      });
    }, 6000);

    return () => clearInterval(interval);
  }, [matchId, match]);

  if (!match) {
    return (
      <div className="py-20 text-center bg-zinc-950 text-white">
        <ShieldAlert className="w-8 h-8 text-red-500 mx-auto mb-2" />
        <p className="text-zinc-400">Target Match stream not accessible right now.</p>
      </div>
    );
  }

  const homeTeam = MOCK_TEAMS.find(t => t.id === match.homeTeamId);
  const awayTeam = MOCK_TEAMS.find(t => t.id === match.awayTeamId);

  if (!homeTeam || !awayTeam) return null;

  const inWatchlist = user?.watchlist.includes(match.id) || false;

  // Send message in chat
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedMessage.trim()) return;

    if (!user) {
      onOpenAuth();
      return;
    }

    const newMessage: ChatMessage = {
      id: `user_${Date.now()}`,
      username: user.username,
      avatar: user.avatar,
      message: typedMessage,
      timestamp: `${new Date().getHours().toString().padStart(2, '0')}:${new Date().getMinutes().toString().padStart(2, '0')}`,
      isPremium: true,
      teamPreference: user.avatar === '⚽' ? undefined : homeTeam.id
    };

    const updated = [...chatMessages, newMessage];
    setChatMessages(updated);
    saveChat(matchId, updated);
    setTypedMessage('');
  };

  const toggleFullscreen = () => {
    if (!playerRef.current) return;
    if (!isFullscreen) {
      playerRef.current.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
    setIsFullscreen(!isFullscreen);
  };

  return (
    <div className="space-y-6" id={`streamer-arena-${match.id}`}>
      {/* Top Breadcrumb row */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#00E5FF]">
            Rai Premium Sports • {match.league}
          </span>
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <span>{homeTeam.name} vs {awayTeam.name} Live Stream</span>
          </h1>
        </div>

        <button
          onClick={() => onToggleWatchlist(match.id)}
          className="bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 font-bold transition-all"
        >
          {inWatchlist ? (
            <>
              <Check className="w-4 h-4 text-green-500" />
              <span className="text-green-400">Saved to Watchlist</span>
            </>
          ) : (
            <>
              <Plus className="w-4 h-4 text-red-500" />
              <span>Watchlist</span>
            </>
          )}
        </button>
      </div>

      {/* Main Stream layout with live Chat on side panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="player-chat-grid">
        {/* Stream Visualizer + custom Player controls */}
        <div className="lg:col-span-2 space-y-4">
          <div 
            ref={playerRef}
            className="relative aspect-video bg-zinc-950 border border-zinc-900 rounded-2xl overflow-hidden group/player"
            id="streaming-screen-wrapper"
          >
            {/* Visual Arena Pitch representation */}
            <div className="absolute inset-0 z-0 bg-zinc-950 flex flex-col items-center justify-center p-4">
              {/* Soccer Turf Pitch Green styling */}
              <div className="relative w-full h-full bg-emerald-900 border-2 border-white/20 rounded-lg flex items-center justify-center overflow-hidden">
                {/* Midfield circle */}
                <div className="absolute w-24 h-24 border border-white/20 rounded-full flex items-center justify-center" />
                {/* Midfield line */}
                <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-white/20" />
                {/* Goal Boxes */}
                <div className="absolute left-0 top-1/4 bottom-1/4 w-12 border-y border-r border-white/20" />
                <div className="absolute right-0 top-1/4 bottom-1/4 w-12 border-y border-l border-white/20" />

                {/* Animated Simulated Player Dots */}
                {match.status === 'LIVE' && isPlaying && (
                  <>
                    {/* Home player circles */}
                    <div className="absolute left-1/4 top-1/4 w-3.5 h-3.5 rounded-full bg-zinc-900 border border-white flex items-center justify-center text-[7px] font-bold text-white shadow-lg animate-bounce">
                      9
                    </div>
                    <div className="absolute left-1/3 top-2/3 w-3.5 h-3.5 rounded-full bg-zinc-900 border border-white flex items-center justify-center text-[7px] font-bold text-white shadow-lg">
                      10
                    </div>

                    {/* Away player circles */}
                    <div className="absolute right-1/4 top-1/3 w-3.5 h-3.5 rounded-full bg-[#00529B] border border-white flex items-center justify-center text-[7px] font-bold text-white shadow-lg animate-bounce">
                      10
                    </div>
                    <div className="absolute right-1/3 top-3/4 w-3.5 h-3.5 rounded-full bg-[#00529B] border border-white flex items-center justify-center text-[7px] font-bold text-white shadow-lg">
                      9
                    </div>

                    {/* Animated Soccer ball */}
                    <div 
                      className="absolute w-2.5 h-2.5 bg-white rounded-full border border-zinc-950 shadow-2xl transition-all duration-1000 ease-in-out z-10 scale-110"
                      style={{ left: `${ballX / 3}%`, top: `${ballY / 2}%` }}
                    />
                  </>
                )}

                {/* TV Static grain/overlay element */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

                {/* Simulated Screen telemetry */}
                <div className="absolute top-4 left-4 bg-black/80 font-mono text-[10px] text-zinc-300 px-3 py-1.5 rounded-xl border border-zinc-800 backdrop-blur">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping" />
                    <span className="font-bold text-white uppercase">{match.status} FEED</span>
                  </div>
                </div>

                {/* Live commentator box */}
                <div className="absolute bottom-4 left-4 right-4 bg-black/80 font-mono text-[9px] sm:text-xs text-red-400 px-3 py-2 rounded-xl border border-zinc-800 backdrop-blur text-center truncate">
                  🎤 {match.status === 'LIVE' ? simText : 'Match broadcast ready. Press play key to start.'}
                </div>

                {/* Play overlays when paused */}
                {!isPlaying && (
                  <div className="absolute inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center z-10">
                    <button 
                      onClick={() => setIsPlaying(true)}
                      className="p-5 rounded-full bg-red-600 hover:bg-red-700 hover:scale-110 transition-transform text-white shadow-2xl"
                    >
                      <Play className="w-7 h-7 fill-current" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Custom media control bar overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black to-transparent opacity-0 group-hover/player:opacity-100 transition-opacity flex items-center justify-between z-20">
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="text-white hover:text-red-500 transition-colors p-1"
                >
                  {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
                </button>

                <div className="flex items-center gap-2">
                  <Volume2 className="w-4 h-4 text-zinc-400" />
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    className="w-16 sm:w-24 accent-red-600 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-[10px] font-mono text-zinc-400 uppercase font-bold bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">
                  HD 1080p
                </span>
                <button 
                  onClick={toggleFullscreen}
                  className="text-white hover:text-red-500 transition-colors p-1"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Quick stream settings detail strip */}
          <div className="flex items-center justify-between p-4 bg-zinc-950 border border-zinc-900 rounded-2xl">
            <div className="flex items-center gap-4">
              <span className="text-3xl filter drop-shadow">{homeTeam.logo}</span>
              <div className="flex flex-col">
                <span className="text-base font-extrabold text-white">
                  {homeTeam.shortName} <span className="text-red-500 text-lg font-mono">{match.homeScore}</span> - <span className="text-red-500 text-lg font-mono">{match.awayScore}</span> {awayTeam.shortName}
                </span>
                {match.status === 'LIVE' ? (
                  <span className="text-[10px] text-zinc-500 font-semibold uppercase">
                    Live Broadcast • Stadium: {homeTeam.stadium}
                  </span>
                ) : (
                  <span className="text-[10px] text-zinc-500 font-semibold uppercase mt-0.5">
                    Stream highlights play list • Completed
                  </span>
                )}
              </div>
            </div>

            <div className="text-right">
              <span className="text-xs uppercase font-extrabold tracking-widest text-red-500 flex items-center gap-1 bg-red-950/20 border border-red-900/35 px-2.5 py-1 rounded-xl">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" /> {match.status === 'LIVE' ? `MIN ${match.currentMinute}'` : 'FT FINAL'}
              </span>
            </div>
          </div>
        </div>

        {/* Live cheer chat chatrooms */}
        <div className="lg:col-span-1 bg-zinc-950 border border-zinc-900 rounded-2xl flex flex-col h-[300px] lg:h-auto min-h-[400px]">
          {/* Header */}
          <div className="p-4 border-b border-zinc-900 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-extrabold text-zinc-100 uppercase tracking-wide flex items-center gap-1.5">
                <Users className="w-4 h-4 text-red-500" />
                Stadium Live Chat
              </h3>
              <p className="text-[10px] text-zinc-500 mt-0.5">Connect and cheer with global Calcio fans.</p>
            </div>
            {match.status === 'LIVE' && (
              <span className="text-[9px] font-mono font-bold text-green-400 bg-green-950/40 border border-green-905 px-2 py-0.5 rounded-full">
                Active
              </span>
            )}
          </div>

          {/* Message scroll log */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 max-h-[350px]">
            {chatMessages.length === 0 ? (
              <div className="text-center py-10">
                <Sparkles className="w-6 h-6 text-zinc-700 mx-auto mb-2" />
                <p className="text-xs text-zinc-500">No chat events. Be the very first to comment!</p>
              </div>
            ) : (
              chatMessages.map((m) => (
                <div key={m.id} className="text-xs space-y-0.5">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-sm">{m.avatar}</span>
                    <span className={`font-bold ${m.isPremium ? 'text-red-400' : 'text-zinc-300'}`}>
                      {m.username}
                    </span>
                    {m.isPremium && (
                      <span className="font-semibold text-[8px] bg-red-950 text-red-400 border border-red-900/40 px-1 py-0.2 rounded">
                        PRO PASS
                      </span>
                    )}
                    <span className="text-[9px] text-zinc-600 font-mono font-medium ml-auto">{m.timestamp}</span>
                  </div>
                  <p className="text-zinc-300 bg-zinc-900/40 p-2 rounded-xl border border-zinc-900/50 leading-relaxed break-words font-medium pl-3">
                    {m.message}
                  </p>
                </div>
              ))
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Form message submission */}
          <form onSubmit={handleSendMessage} className="p-3 border-t border-zinc-900 bg-zinc-900/10">
            <div className="flex gap-2">
              <input
                type="text"
                value={typedMessage}
                onChange={(e) => setTypedMessage(e.target.value)}
                placeholder={user ? "Scream your support..." : "Login or Register to comment..."}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-red-600 font-medium"
                id="live-chat-input"
              />
              <button
                type="submit"
                className="bg-red-600 hover:bg-red-700 text-white rounded-xl p-2 shrink-0 transition-colors"
                id="live-chat-submit"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Tabs list (Stats, lineups, Timeline) */}
      <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6 sm:p-8 space-y-6" id="match-details-container">
        <div className="flex border-b border-zinc-900">
          {(['stats', 'lineup', 'timeline'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 px-6 text-sm font-extrabold uppercase tracking-wider relative transition-colors ${
                activeTab === tab ? 'text-red-500' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {tab === 'stats' ? 'Tournament Stats' : tab === 'lineup' ? 'Tactical Lineups' : 'Timeline events'}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 to-red-400" />
              )}
            </button>
          ))}
        </div>

        {/* Stats Content */}
        {activeTab === 'stats' && (
          <div className="space-y-4 max-w-2xl" id="match-stats-tab">
            {Object.entries(match.stats).map(([key, value]) => {
              const typedValue = value as { home: number; away: number };
              const homeVal = typedValue.home;
              const awayVal = typedValue.away;
              const total = homeVal + awayVal || 100;
              const homePct = Math.round((homeVal / total) * 100);

              const formattedLabel = key
                .replace(/([A-Z])/g, ' $1')
                .replace(/^./, (str) => str.toUpperCase());

              return (
                <div key={key} className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs font-bold text-zinc-300">
                    <span className="font-mono">{homeVal} {key === 'possession' && '%'}</span>
                    <span className="uppercase text-[10px] tracking-wider text-zinc-500">{formattedLabel}</span>
                    <span className="font-mono">{awayVal} {key === 'possession' && '%'}</span>
                  </div>

                  <div className="h-2 rounded-full overflow-hidden bg-zinc-900 flex">
                    <div 
                      className="bg-red-600 h-full border-r border-zinc-950 transition-all duration-1000"
                      style={{ width: `${homePct}%` }}
                    />
                    <div 
                      className="bg-cyan-500 h-full transition-all duration-1000"
                      style={{ width: `${100 - homePct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Lineups Tactical Pitch Content */}
        {activeTab === 'lineup' && (
          <div className="space-y-6" id="match-lineup-tab">
            {/* Visual Tactical Pitch displaying 4-3-3 players */}
            <div className="relative aspect-[3/2] max-w-xl mx-auto bg-green-950 border border-white/10 rounded-2xl overflow-hidden p-6 shadow-2xl">
              {/* Pitch layout */}
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/20 to-[#0A2F1D] opacity-60 pointer-events-none" />
              <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-white/20" />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 border-2 border-white/10 rounded-full" />
              
              {/* homeTeam circles on tactical layout */}
              <div className="absolute inset-0">
                {/* Positions coordinates for homeTeam 4-3-3 */}
                <button 
                  onClick={() => setSelectedPlayer(homeTeam.squad[0])}
                  className="absolute left-[8%] top-[45%] -translate-y-1/2 w-8 h-8 rounded-full bg-zinc-950 border-2 border-white text-zinc-400 font-mono text-[9px] font-bold flex items-center justify-center hover:scale-110 active:scale-95 transition-transform"
                >
                  GK
                </button>
                <button 
                  onClick={() => setSelectedPlayer(homeTeam.squad[1])}
                  className="absolute left-[20%] top-[20%] -translate-y-1/2 w-8 h-8 rounded-full bg-zinc-950 border-2 border-white text-zinc-400 font-mono text-[9px] font-bold flex items-center justify-center hover:scale-110 active:scale-95 transition-transform"
                >
                  DF
                </button>
                <button 
                  onClick={() => setSelectedPlayer(homeTeam.squad[2])}
                  className="absolute left-[20%] top-[70%] -translate-y-1/2 w-8 h-8 rounded-full bg-zinc-950 border-2 border-white text-zinc-400 font-mono text-[9px] font-bold flex items-center justify-center hover:scale-110 active:scale-95 transition-transform"
                >
                  DF
                </button>
                <button 
                  onClick={() => setSelectedPlayer(homeTeam.squad[3])}
                  className="absolute left-[35%] top-[15%] -translate-y-1/2 w-8 h-8 rounded-full bg-zinc-950 border-2 border-white text-zinc-400 font-mono text-[9px] font-bold flex items-center justify-center hover:scale-110 active:scale-95 transition-transform"
                >
                  MID
                </button>
                <button 
                  onClick={() => setSelectedPlayer(homeTeam.squad[4])}
                  className="absolute left-[35%] top-[50%] -translate-y-1/2 w-8 h-8 rounded-full bg-zinc-950 border-2 border-white text-zinc-400 font-mono text-[9px] font-bold flex items-center justify-center hover:scale-110 active:scale-95 transition-transform"
                >
                  MID
                </button>
                <button 
                  onClick={() => setSelectedPlayer(homeTeam.squad[7])}
                  className="absolute left-[45%] top-[30%] -translate-y-1/2 w-8 h-8 rounded-full bg-zinc-950 border-2 border-white text-zinc-400 font-mono text-[9px] font-bold flex items-center justify-center hover:scale-110 active:scale-95 transition-transform"
                >
                  FW
                </button>
                <button 
                  onClick={() => setSelectedPlayer(homeTeam.squad[5])}
                  className="absolute left-[45%] top-[70%] -translate-y-1/2 w-8 h-8 rounded-full bg-zinc-950 border-2 border-white text-zinc-400 font-mono text-[9px] font-bold flex items-center justify-center hover:scale-110 active:scale-95 transition-transform"
                >
                  ST
                </button>

                {/* awayTeam circles */}
                <button 
                  onClick={() => setSelectedPlayer(awayTeam.squad[0])}
                  className="absolute right-[8%] top-[45%] -translate-y-1/2 w-8 h-8 rounded-full bg-cyan-950 border-2 border-cyan-400 text-cyan-300 font-mono text-[9px] font-bold flex items-center justify-center hover:scale-110 active:scale-95 transition-transform"
                >
                  GK
                </button>
                <button 
                  onClick={() => setSelectedPlayer(awayTeam.squad[1])}
                  className="absolute right-[20%] top-[25%] -translate-y-1/2 w-8 h-8 rounded-full bg-cyan-950 border-2 border-cyan-400 text-cyan-300 font-mono text-[9px] font-bold flex items-center justify-center hover:scale-110 active:scale-95 transition-transform"
                >
                  DF
                </button>
                <button 
                  onClick={() => setSelectedPlayer(awayTeam.squad[2])}
                  className="absolute right-[20%] top-[65%] -translate-y-1/2 w-8 h-8 rounded-full bg-cyan-950 border-2 border-cyan-400 text-cyan-300 font-mono text-[9px] font-bold flex items-center justify-center hover:scale-110 active:scale-95 transition-transform"
                >
                  DF
                </button>
                <button 
                  onClick={() => setSelectedPlayer(awayTeam.squad[3])}
                  className="absolute right-[35%] top-[30%] -translate-y-1/2 w-8 h-8 rounded-full bg-cyan-950 border-2 border-cyan-400 text-cyan-300 font-mono text-[9px] font-bold flex items-center justify-center hover:scale-110 active:scale-95 transition-transform"
                >
                  MID
                </button>
                <button 
                  onClick={() => setSelectedPlayer(awayTeam.squad[4])}
                  className="absolute right-[35%] top-[70%] -translate-y-1/2 w-8 h-8 rounded-full bg-cyan-950 border-2 border-cyan-400 text-cyan-300 font-mono text-[9px] font-bold flex items-center justify-center hover:scale-110 active:scale-95 transition-transform"
                >
                  MID
                </button>
                <button 
                  onClick={() => setSelectedPlayer(awayTeam.squad[5])}
                  className="absolute right-[45%] top-[45%] -translate-y-1/2 w-8 h-8 rounded-full bg-cyan-950 border-2 border-cyan-400 text-cyan-300 font-mono text-[9px] font-bold flex items-center justify-center hover:scale-110 active:scale-95 transition-transform"
                >
                  FW
                </button>
              </div>

              {/* Dynamic coach names */}
              <div className="absolute bottom-2 left-4 text-[9px] font-bold font-mono text-zinc-400">{homeTeam.shortName} Coach: {homeTeam.manager}</div>
              <div className="absolute bottom-2 right-4 text-[9px] font-bold font-mono text-zinc-400">{awayTeam.shortName} Coach: {awayTeam.manager}</div>
            </div>

            <p className="text-center text-[10px] text-zinc-500 font-semibold italic">
              *Click any player coordinate dot on the tactical radar board above to inspect their ratings.
            </p>

            {/* Selected Player profile info box */}
            {selectedPlayer && (
              <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl max-w-md mx-auto space-y-2 relative">
                <button onClick={() => setSelectedPlayer(null)} className="absolute top-2 right-2 text-zinc-500 hover:text-white text-xs">Close</button>
                <div className="flex items-center gap-3">
                  <span className="text-xl">⭐</span>
                  <div>
                    <h4 className="font-bold text-white text-sm">{selectedPlayer.name} <span className="text-zinc-500">#{selectedPlayer.number}</span></h4>
                    <p className="text-xs text-zinc-400">{selectedPlayer.nationality} • {selectedPlayer.position}</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-2 text-center text-[10px] font-mono font-bold text-zinc-400">
                  <div className="bg-zinc-950 p-2 border border-zinc-800 rounded">
                    <div className="text-emerald-400 text-xs">{selectedPlayer.rating}</div>
                    <div>General Rating</div>
                  </div>
                  <div className="bg-zinc-950 p-2 border border-zinc-800 rounded">
                    <div className="text-red-400 text-xs">{selectedPlayer.goals}</div>
                    <div>Goals</div>
                  </div>
                  <div className="bg-zinc-950 p-2 border border-zinc-800 rounded">
                    <div className="text-[#00E5FF] text-xs">{selectedPlayer.assists}</div>
                    <div>Assists</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Timeline Content */}
        {activeTab === 'timeline' && (
          <div className="space-y-4 max-w-xl" id="match-timeline-tab">
            {match.timeline.length === 0 ? (
              <p className="text-xs text-zinc-500 text-center py-4">No timeline logs generated yet for this fixture slot.</p>
            ) : (
              match.timeline.map((event, idx) => (
                <div key={event.id} className="flex gap-4 items-start text-xs font-semibold">
                  <div className="w-12 text-zinc-500 font-mono text-center shrink-0">
                    {event.minute}'
                  </div>

                  <div className="flex-1 bg-zinc-900/60 p-3.5 rounded-xl border border-zinc-900 flex items-start gap-3">
                    <span className="text-base select-none">
                      {event.type === 'GOAL' ? '⚽' : event.type === 'YELLOW_CARD' ? '🟨' : event.type === 'RED_CARD' ? '🟥' : event.type === 'SUBSTITUTION' ? '🔄' : '🏁'}
                    </span>
                    <div>
                      <div className="font-extrabold text-[#00E5FF] uppercase text-[10px] tracking-wider mb-0.5">
                        {event.type}
                      </div>
                      <p className="text-zinc-300 font-medium">{event.detail}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
