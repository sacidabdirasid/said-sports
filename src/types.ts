export interface Player {
  id: string;
  name: string;
  number: number;
  position: 'Goalkeeper' | 'Defender' | 'Midfielder' | 'Forward';
  rating: number;
  goals: number;
  assists: number;
  nationality: string;
}

export interface Team {
  id: string;
  name: string;
  shortName: string;
  logo: string; // Emoji, short initial code, or custom SVG representation
  primaryColor: string; // Tailwind class or hex color code
  secondaryColor: string;
  stadium: string;
  manager: string;
  founded: number;
  description: string;
  squad: Player[];
  form: ('W' | 'D' | 'L')[];
}

export interface MatchStats {
  possession: { home: number; away: number };
  shots: { home: number; away: number };
  shotsOnTarget: { home: number; away: number };
  corners: { home: number; away: number };
  fouls: { home: number; away: number };
  yellowCards: { home: number; away: number };
  redCards: { home: number; away: number };
}

export interface TimelineEvent {
  id: string;
  minute: number;
  type: 'GOAL' | 'YELLOW_CARD' | 'RED_CARD' | 'SUBSTITUTION' | 'KICKOFF' | 'FULLTIME';
  teamId?: string;
  detail: string;
  playerName?: string;
  playerOutName?: string; // For substitutions
}

export interface Match {
  id: string;
  homeTeamId: string;
  awayTeamId: string;
  homeScore: number;
  awayScore: number;
  status: 'LIVE' | 'UPCOMING' | 'FINISHED';
  startTime: string; // Date-string or readable format e.g. "Today 20:45", "Tomorrow 18:00"
  league: string; // "Serie A" | "Champions League" | "Premier League" | "La Liga"
  streamUrl: string; // URL path of mock video stream or visualizer ID
  currentMinute: number;
  viewerCount: number;
  description: string;
  stats: MatchStats;
  timeline: TimelineEvent[];
  isFeatured?: boolean;
}

export interface LeagueStanding {
  teamId: string;
  teamName: string;
  teamLogo: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
  form: ('W' | 'D' | 'L')[];
}

export interface ChatMessage {
  id: string;
  username: string;
  avatar: string;
  message: string;
  timestamp: string;
  teamPreference?: string; // Team ID if they support a specific team
  isPremium?: boolean;
  isAdmin?: boolean;
}

export interface User {
  username: string;
  email: string;
  isAdmin: boolean;
  watchlist: string[]; // Match IDs
  avatar: string;
}

export interface LeagueInfo {
  id: string;
  name: string;
  country: string;
  logo: string;
}
