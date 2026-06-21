import { Team, Match, LeagueStanding, Player, LeagueInfo, ChatMessage } from '../types';

export const LEAGUES: LeagueInfo[] = [
  { id: 'serie-a', name: 'Serie A Enilive', country: 'Italy', logo: '🇮🇹' },
  { id: 'champions-league', name: 'UEFA Champions League', country: 'Europe', logo: '🇪🇺' },
  { id: 'premier-league', name: 'Premier League', country: 'England', logo: '🇬🇧' },
];

export const MOCK_TEAMS: Team[] = [
  {
    id: 'juv',
    name: 'Juventus FC',
    shortName: 'JUV',
    logo: '⚪⚫',
    primaryColor: '#000000',
    secondaryColor: '#ffffff',
    stadium: 'Allianz Stadium',
    manager: 'Thiago Motta',
    founded: 1897,
    description: 'One of the most decorated clubs in Italian football, famous for its rock-solid defense and tactical excellence.',
    form: ['W', 'D', 'W', 'W', 'D'],
    squad: [
      { id: 'juv_1', name: 'Michele Di Gregorio', number: 1, position: 'Goalkeeper', rating: 85, goals: 0, assists: 0, nationality: 'Italy' },
      { id: 'juv_2', name: 'Gleison Bremer', number: 3, position: 'Defender', rating: 88, goals: 2, assists: 0, nationality: 'Brazil' },
      { id: 'juv_3', name: 'Federico Gatti', number: 4, position: 'Defender', rating: 83, goals: 1, assists: 0, nationality: 'Italy' },
      { id: 'juv_4', name: 'Manuel Locatelli', number: 5, position: 'Midfielder', rating: 84, goals: 1, assists: 3, nationality: 'Italy' },
      { id: 'juv_5', name: 'Teun Koopmeiners', number: 8, position: 'Midfielder', rating: 86, goals: 4, assists: 6, nationality: 'Netherlands' },
      { id: 'juv_6', name: 'Dušan Vlahović', number: 9, position: 'Forward', rating: 87, goals: 14, assists: 2, nationality: 'Serbia' },
      { id: 'juv_7', name: 'Kenan Yıldız', number: 10, position: 'Forward', rating: 84, goals: 6, assists: 5, nationality: 'Turkey' },
      { id: 'juv_8', name: 'Francisco Conceição', number: 7, position: 'Forward', rating: 83, goals: 3, assists: 4, nationality: 'Portugal' },
      { id: 'juv_9', name: 'Andrea Cambiaso', number: 27, position: 'Defender', rating: 84, goals: 2, assists: 5, nationality: 'Italy' },
      { id: 'juv_10', name: 'Douglas Luiz', number: 26, position: 'Midfielder', rating: 85, goals: 2, assists: 2, nationality: 'Brazil' },
      { id: 'juv_11', name: 'Pierre Kalulu', number: 15, position: 'Defender', rating: 82, goals: 0, assists: 1, nationality: 'France' }
    ]
  },
  {
    id: 'int',
    name: 'Inter Milan',
    shortName: 'INT',
    logo: '⚫🔵',
    primaryColor: '#00529B',
    secondaryColor: '#000000',
    stadium: 'San Siro',
    manager: 'Simone Inzaghi',
    founded: 1908,
    description: 'Reigning Italian powerhouse showcasing high-intensity 3-5-2 transitions and prolific counter-attacks.',
    form: ['W', 'W', 'D', 'W', 'W'],
    squad: [
      { id: 'int_1', name: 'Yann Sommer', number: 1, position: 'Goalkeeper', rating: 86, goals: 0, assists: 0, nationality: 'Switzerland' },
      { id: 'int_2', name: 'Alessandro Bastoni', number: 95, position: 'Defender', rating: 88, goals: 1, assists: 4, nationality: 'Italy' },
      { id: 'int_3', name: 'Francesco Acerbi', number: 15, position: 'Defender', rating: 84, goals: 0, assists: 1, nationality: 'Italy' },
      { id: 'int_4', name: 'Nicolò Barella', number: 23, position: 'Midfielder', rating: 89, goals: 3, assists: 8, nationality: 'Italy' },
      { id: 'int_5', name: 'Hakan Çalhanoğlu', number: 20, position: 'Midfielder', rating: 88, goals: 9, assists: 5, nationality: 'Turkey' },
      { id: 'int_6', name: 'Lautaro Martínez', number: 10, position: 'Forward', rating: 90, goals: 18, assists: 4, nationality: 'Argentina' },
      { id: 'int_7', name: 'Marcus Thuram', number: 9, position: 'Forward', rating: 87, goals: 12, assists: 7, nationality: 'France' },
      { id: 'int_8', name: 'Federico Dimarco', number: 32, position: 'Defender', rating: 87, goals: 5, assists: 8, nationality: 'Italy' },
      { id: 'int_9', name: 'Denzel Dumfries', number: 2, position: 'Defender', rating: 83, goals: 2, assists: 4, nationality: 'Netherlands' },
      { id: 'int_10', name: 'Henrikh Mkhitaryan', number: 22, position: 'Midfielder', rating: 84, goals: 2, assists: 3, nationality: 'Armenia' },
      { id: 'int_11', name: 'Benjamin Pavard', number: 28, position: 'Defender', rating: 85, goals: 1, assists: 2, nationality: 'France' }
    ]
  },
  {
    id: 'mil',
    name: 'AC Milan',
    shortName: 'MIL',
    logo: '🔴⚫',
    primaryColor: '#E30613',
    secondaryColor: '#000000',
    stadium: 'San Siro',
    manager: 'Paulo Fonseca',
    founded: 1899,
    description: '7-time UEFA Champions League winners, recognized for explosive wing-play and rich European history.',
    form: ['W', 'L', 'W', 'D', 'W'],
    squad: [
      { id: 'mil_1', name: 'Mike Maignan', number: 16, position: 'Goalkeeper', rating: 88, goals: 0, assists: 1, nationality: 'France' },
      { id: 'mil_2', name: 'Fikayo Tomori', number: 23, position: 'Defender', rating: 84, goals: 1, assists: 0, nationality: 'England' },
      { id: 'mil_3', name: 'Theo Hernández', number: 19, position: 'Defender', rating: 87, goals: 4, assists: 6, nationality: 'France' },
      { id: 'mil_4', name: 'Tijjani Reijnders', number: 14, position: 'Midfielder', rating: 85, goals: 5, assists: 4, nationality: 'Netherlands' },
      { id: 'mil_5', name: 'Yacine Adli', number: 7, position: 'Midfielder', rating: 81, goals: 1, assists: 2, nationality: 'Algeria' },
      { id: 'mil_6', name: 'Rafael Leão', number: 10, position: 'Forward', rating: 89, goals: 10, assists: 11, nationality: 'Portugal' },
      { id: 'mil_7', name: 'Christian Pulisic', number: 11, position: 'Forward', rating: 86, goals: 11, assists: 8, nationality: 'United States' },
      { id: 'mil_8', name: 'Alvaro Morata', number: 7, position: 'Forward', rating: 84, goals: 7, assists: 3, nationality: 'Spain' },
      { id: 'mil_9', name: 'Ruben Loftus-Cheek', number: 8, position: 'Midfielder', rating: 83, goals: 4, assists: 2, nationality: 'England' },
      { id: 'mil_10', name: 'Matteo Gabbia', number: 46, position: 'Defender', rating: 81, goals: 2, assists: 0, nationality: 'Italy' },
      { id: 'mil_11', name: 'Emerson Royal', number: 22, position: 'Defender', rating: 79, goals: 0, assists: 1, nationality: 'Brazil' }
    ]
  },
  {
    id: 'nap',
    name: 'SSC Napoli',
    shortName: 'NAP',
    logo: '🔵⚪',
    primaryColor: '#003087',
    secondaryColor: '#ffffff',
    stadium: 'Diego Armando Maradona Stadium',
    manager: 'Antonio Conte',
    founded: 1926,
    description: 'Passion-fueled Southern giants playing aggressive, high-pressing possession football with intense system-based discipline.',
    form: ['W', 'W', 'W', 'L', 'W'],
    squad: [
      { id: 'nap_1', name: 'Alex Meret', number: 1, position: 'Goalkeeper', rating: 83, goals: 0, assists: 0, nationality: 'Italy' },
      { id: 'nap_2', name: 'Alessandro Buongiorno', number: 4, position: 'Defender', rating: 86, goals: 1, assists: 1, nationality: 'Italy' },
      { id: 'nap_3', name: 'Amir Rrahmani', number: 13, position: 'Defender', rating: 83, goals: 2, assists: 0, nationality: 'Kosovo' },
      { id: 'nap_4', name: 'Stanislav Lobotka', number: 68, position: 'Midfielder', rating: 85, goals: 0, assists: 2, nationality: 'Slovakia' },
      { id: 'nap_5', name: 'Frank Anguissa', number: 99, position: 'Midfielder', rating: 84, goals: 1, assists: 3, nationality: 'Cameroon' },
      { id: 'nap_6', name: 'Scott McTominay', number: 8, position: 'Midfielder', rating: 84, goals: 5, assists: 3, nationality: 'Scotland' },
      { id: 'nap_7', name: 'Khvicha Kvaratskhelia', number: 77, position: 'Forward', rating: 88, goals: 11, assists: 7, nationality: 'Georgia' },
      { id: 'nap_8', name: 'Romelu Lukaku', number: 11, position: 'Forward', rating: 85, goals: 13, assists: 5, nationality: 'Belgium' },
      { id: 'nap_9', name: 'Giovanni Di Lorenzo', number: 22, position: 'Defender', rating: 84, goals: 3, assists: 4, nationality: 'Italy' },
      { id: 'nap_10', name: 'Mathías Olivera', number: 17, position: 'Defender', rating: 80, goals: 0, assists: 2, nationality: 'Uruguay' },
      { id: 'nap_11', name: 'David Neres', number: 90, position: 'Forward', rating: 82, goals: 3, assists: 5, nationality: 'Brazil' }
    ]
  },
  {
    id: 'rom',
    name: 'AS Roma',
    shortName: 'ROM',
    logo: '🔴🟡',
    primaryColor: '#8E172C',
    secondaryColor: '#F1A513',
    stadium: 'Stadio Olimpico',
    manager: 'Claudio Ranieri',
    founded: 1927,
    description: 'The Wolves of Rome are legendary for their fanatical support and proud history in the Capital.',
    form: ['L', 'W', 'D', 'L', 'D'],
    squad: [
      { id: 'rom_1', name: 'Mile Svilar', number: 99, position: 'Goalkeeper', rating: 84, goals: 0, assists: 0, nationality: 'Serbia' },
      { id: 'rom_2', name: 'Gianluca Mancini', number: 23, position: 'Defender', rating: 83, goals: 2, assists: 1, nationality: 'Italy' },
      { id: 'rom_3', name: 'Evan Ndicka', number: 5, position: 'Defender', rating: 82, goals: 0, assists: 0, nationality: 'Ivory Coast' },
      { id: 'rom_4', name: 'Lorenzo Pellegrini', number: 7, position: 'Midfielder', rating: 83, goals: 3, assists: 5, nationality: 'Italy' },
      { id: 'rom_5', name: 'Bryan Cristante', number: 4, position: 'Midfielder', rating: 82, goals: 1, assists: 2, nationality: 'Italy' },
      { id: 'rom_6', name: 'Paulo Dybala', number: 21, position: 'Forward', rating: 87, goals: 9, assists: 6, nationality: 'Argentina' },
      { id: 'rom_7', name: 'Artem Dovbyk', number: 11, position: 'Forward', rating: 84, goals: 8, assists: 2, nationality: 'Ukraine' },
      { id: 'rom_8', name: 'Angelino', number: 3, position: 'Defender', rating: 81, goals: 1, assists: 4, nationality: 'Spain' },
      { id: 'rom_9', name: 'Manu Koné', number: 17, position: 'Midfielder', rating: 80, goals: 1, assists: 1, nationality: 'France' },
      { id: 'rom_10', name: 'Alexis Saelemaekers', number: 56, position: 'Midfielder', rating: 79, goals: 2, assists: 3, nationality: 'Belgium' },
      { id: 'rom_11', name: 'Zeki Çelik', number: 19, position: 'Defender', rating: 78, goals: 0, assists: 1, nationality: 'Turkey' }
    ]
  },
  {
    id: 'rma',
    name: 'Real Madrid CF',
    shortName: 'RMA',
    logo: '👑⚪',
    primaryColor: '#FFFFFF',
    secondaryColor: '#122D6E',
    stadium: 'Estadio Santiago Bernabéu',
    manager: 'Carlo Ancelotti',
    founded: 1902,
    description: 'The Kings of Europe, absolute powerhouse of football history with an unparalleled collection of global superstars.',
    form: ['W', 'W', 'W', 'D', 'W'],
    squad: [
      { id: 'rma_1', name: 'Thibaut Courtois', number: 1, position: 'Goalkeeper', rating: 91, goals: 0, assists: 0, nationality: 'Belgium' },
      { id: 'rma_2', name: 'Antonio Rüdiger', number: 22, position: 'Defender', rating: 88, goals: 1, assists: 1, nationality: 'Germany' },
      { id: 'rma_3', name: 'Éder Militão', number: 3, position: 'Defender', rating: 86, goals: 1, assists: 0, nationality: 'Brazil' },
      { id: 'rma_4', name: 'Federico Valverde', number: 8, position: 'Midfielder', rating: 89, goals: 4, assists: 6, nationality: 'Uruguay' },
      { id: 'rma_5', name: 'Jude Bellingham', number: 5, position: 'Midfielder', rating: 91, goals: 10, assists: 9, nationality: 'England' },
      { id: 'rma_6', name: 'Kylian Mbappé', number: 9, position: 'Forward', rating: 92, goals: 16, assists: 5, nationality: 'France' },
      { id: 'rma_7', name: 'Vinícius Júnior', number: 7, position: 'Forward', rating: 91, goals: 15, assists: 11, nationality: 'Brazil' },
      { id: 'rma_8', name: 'Daniel Carvajal', number: 2, position: 'Defender', rating: 86, goals: 1, assists: 3, nationality: 'Spain' },
      { id: 'rma_9', name: 'Eduardo Camavinga', number: 6, position: 'Midfielder', rating: 86, goals: 1, assists: 2, nationality: 'France' },
      { id: 'rma_10', name: 'Aurélien Tchouaméni', number: 14, position: 'Midfielder', rating: 86, goals: 1, assists: 1, nationality: 'France' },
      { id: 'rma_11', name: 'Rodrygo Silva', number: 11, position: 'Forward', rating: 86, goals: 8, assists: 6, nationality: 'Brazil' }
    ]
  },
  {
    id: 'mci',
    name: 'Manchester City FC',
    shortName: 'MCI',
    logo: '🔵🐝',
    primaryColor: '#6CABDD',
    secondaryColor: '#1C2C5B',
    stadium: 'Etihad Stadium',
    manager: 'Pep Guardiola',
    founded: 1880,
    description: 'Precision possession football creators playing a complex fluid-system that dominates territory and controls matches.',
    form: ['W', 'D', 'W', 'W', 'L'],
    squad: [
      { id: 'mci_1', name: 'Ederson Moraes', number: 31, position: 'Goalkeeper', rating: 87, goals: 0, assists: 1, nationality: 'Brazil' },
      { id: 'mci_2', name: 'Rúben Dias', number: 3, position: 'Defender', rating: 89, goals: 0, assists: 0, nationality: 'Portugal' },
      { id: 'mci_3', name: 'John Stones', number: 5, position: 'Defender', rating: 85, goals: 2, assists: 1, nationality: 'England' },
      { id: 'mci_4', name: 'Rodri Hernández', number: 16, position: 'Midfielder', rating: 91, goals: 6, assists: 7, nationality: 'Spain' },
      { id: 'mci_5', name: 'Kevin De Bruyne', number: 17, position: 'Midfielder', rating: 91, goals: 5, assists: 14, nationality: 'Belgium' },
      { id: 'mci_6', name: 'Erling Haaland', number: 9, position: 'Forward', rating: 91, goals: 22, assists: 3, nationality: 'Norway' },
      { id: 'mci_7', name: 'Phil Foden', number: 47, position: 'Forward', rating: 89, goals: 11, assists: 8, nationality: 'England' },
      { id: 'mci_8', name: 'Bernardo Silva', number: 20, position: 'Midfielder', rating: 88, goals: 6, assists: 7, nationality: 'Portugal' },
      { id: 'mci_9', name: 'Manuel Akanji', number: 25, position: 'Defender', rating: 84, goals: 1, assists: 1, nationality: 'Switzerland' },
      { id: 'mci_10', name: 'Josko Gvardiol', number: 24, position: 'Defender', rating: 86, goals: 3, assists: 2, nationality: 'Croatia' },
      { id: 'mci_11', name: 'Jeremy Doku', number: 11, position: 'Forward', rating: 83, goals: 4, assists: 6, nationality: 'Belgium' }
    ]
  }
];

export const INITIAL_STANDING: LeagueStanding[] = [
  { teamId: 'int', teamName: 'Inter Milan', teamLogo: '⚫🔵', played: 26, won: 18, drawn: 6, lost: 2, goalsFor: 59, goalsAgainst: 18, goalDifference: 41, points: 60, form: ['W', 'W', 'D', 'W', 'W'] },
  { teamId: 'nap', teamName: 'SSC Napoli', teamLogo: '🔵⚪', played: 26, won: 17, drawn: 5, lost: 4, goalsFor: 44, goalsAgainst: 21, goalDifference: 23, points: 56, form: ['W', 'W', 'W', 'L', 'W'] },
  { teamId: 'juv', teamName: 'Juventus FC', teamLogo: '⚪⚫', played: 26, won: 16, drawn: 8, lost: 2, goalsFor: 42, goalsAgainst: 15, goalDifference: 27, points: 56, form: ['W', 'D', 'W', 'W', 'D'] },
  { teamId: 'mil', teamName: 'AC Milan', teamLogo: '🔴⚫', played: 26, won: 15, drawn: 5, lost: 6, goalsFor: 48, goalsAgainst: 32, goalDifference: 16, points: 50, form: ['W', 'L', 'W', 'D', 'W'] },
  { teamId: 'rom', teamName: 'AS Roma', teamLogo: '🔴🟡', played: 26, won: 10, drawn: 8, lost: 8, goalsFor: 38, goalsAgainst: 35, goalDifference: 3, points: 38, form: ['L', 'W', 'D', 'L', 'D'] }
];

export const INITIAL_MATCHES: Match[] = [
  {
    id: 'match_1',
    homeTeamId: 'juv',
    awayTeamId: 'int',
    homeScore: 2,
    awayScore: 1,
    status: 'LIVE',
    startTime: 'Today 20:45',
    league: 'Serie A',
    streamUrl: 'mock_match_1',
    currentMinute: 72,
    viewerCount: 154200,
    isFeatured: true,
    description: 'Derby d\'Italia live broadcast. Juventus hosts title favorites Inter in highly charged visual tactical warfare of Italian giants.',
    stats: {
      possession: { home: 44, away: 56 },
      shots: { home: 11, away: 14 },
      shotsOnTarget: { home: 5, away: 6 },
      corners: { home: 4, away: 8 },
      fouls: { home: 12, away: 9 },
      yellowCards: { home: 2, away: 1 },
      redCards: { home: 0, away: 0 }
    },
    timeline: [
      { id: 'ev_1', minute: 0, type: 'KICKOFF', detail: 'Match kicked off under the brilliant Allianz lights.' },
      { id: 'ev_2', minute: 14, type: 'YELLOW_CARD', teamId: 'int', playerName: 'Alessandro Bastoni', detail: 'Tactical foul on Kenan Yıldız' },
      { id: 'ev_3', minute: 28, type: 'GOAL', teamId: 'juv', playerName: 'Dušan Vlahović', detail: 'Superb curling top-corner finish assisted by Koopmeiners.' },
      { id: 'ev_4', minute: 45, type: 'KICKOFF', detail: 'Second half commenced with Inter mounting press.' },
      { id: 'ev_5', minute: 54, type: 'GOAL', teamId: 'int', playerName: 'Lautaro Martínez', detail: 'Tapped-in close-range rebound off Sommer\'s initial save.' },
      { id: 'ev_6', minute: 67, type: 'GOAL', teamId: 'juv', playerName: 'Kenan Yıldız', detail: 'Stunning solo counter-attack dribble cutting around Acerbi and hammering home.' }
    ]
  },
  {
    id: 'match_2',
    homeTeamId: 'mil',
    awayTeamId: 'nap',
    homeScore: 0,
    awayScore: 0,
    status: 'LIVE',
    startTime: 'Today 19:00',
    league: 'Serie A',
    streamUrl: 'mock_match_2',
    currentMinute: 44,
    viewerCount: 94800,
    description: 'Antonio Conte\'s Napoli travels to San Siro to square off against Paulo Fonseca\'s flying Rossoneri.',
    stats: {
      possession: { home: 52, away: 48 },
      shots: { home: 6, away: 4 },
      shotsOnTarget: { home: 2, away: 1 },
      corners: { home: 3, away: 2 },
      fouls: { home: 8, away: 11 },
      yellowCards: { home: 1, away: 2 },
      redCards: { home: 0, away: 0 }
    },
    timeline: [
      { id: 'ev_2_1', minute: 0, type: 'KICKOFF', detail: 'Kickoff at iconic San Siro Stadium.' },
      { id: 'ev_2_2', minute: 18, type: 'YELLOW_CARD', teamId: 'nap', playerName: 'Scott McTominay', detail: 'Late tackle on Tijjani Reijnders' },
      { id: 'ev_2_3', minute: 31, type: 'YELLOW_CARD', teamId: 'mil', playerName: 'Fikayo Tomori', detail: 'Foul on Romelu Lukaku' }
    ]
  },
  {
    id: 'match_3',
    homeTeamId: 'rma',
    awayTeamId: 'juv',
    homeScore: 0,
    awayScore: 0,
    status: 'UPCOMING',
    startTime: 'Tomorrow 21:00',
    league: 'Champions League',
    streamUrl: 'mock_match_3',
    currentMinute: 0,
    viewerCount: 0,
    description: 'European epic clash. Real Madrid hosts Juventus at the Bernabéu in a star-studded UEFA Champions League showdown.',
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
  },
  {
    id: 'match_4',
    homeTeamId: 'mci',
    awayTeamId: 'int',
    homeScore: 0,
    awayScore: 0,
    status: 'UPCOMING',
    startTime: 'June 23, 21:00',
    league: 'Champions League',
    streamUrl: 'mock_match_4',
    currentMinute: 0,
    viewerCount: 0,
    description: 'Rematch of the UCL final. Pep Guardiola takes on Simone Inzaghi in a high-caliber tactical layout.',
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
  },
  {
    id: 'match_5',
    homeTeamId: 'nap',
    awayTeamId: 'rom',
    homeScore: 3,
    awayScore: 1,
    status: 'FINISHED',
    startTime: 'Yesterday 18:00',
    league: 'Serie A',
    streamUrl: 'mock_match_5',
    currentMinute: 90,
    viewerCount: 0,
    description: 'Derby del Sole finishes in high octane fashion as Napoli scores twice late to lock up 3 pivotal points.',
    stats: {
      possession: { home: 58, away: 42 },
      shots: { home: 18, away: 9 },
      shotsOnTarget: { home: 8, away: 3 },
      corners: { home: 7, away: 4 },
      fouls: { home: 10, away: 15 },
      yellowCards: { home: 1, away: 4 },
      redCards: { home: 0, away: 1 }
    },
    timeline: [
      { id: 'ev_5_1', minute: 0, type: 'KICKOFF', detail: 'Match kicked off in Naples.' },
      { id: 'ev_5_2', minute: 22, type: 'GOAL', teamId: 'nap', playerName: 'Romelu Lukaku', detail: 'Header from a Kvaratskhelia cross.' },
      { id: 'ev_5_3', minute: 42, type: 'YELLOW_CARD', teamId: 'rom', playerName: 'Gianluca Mancini', detail: 'Protesting referee choice.' },
      { id: 'ev_5_4', minute: 55, type: 'GOAL', teamId: 'rom', playerName: 'Paulo Dybala', detail: 'Incredible direct free-kick bending into the corner.' },
      { id: 'ev_5_5', minute: 78, type: 'RED_CARD', teamId: 'rom', playerName: 'Gianluca Mancini', detail: 'Second yellow for blocking Kvaratskhelia.' },
      { id: 'ev_5_6', minute: 83, type: 'GOAL', teamId: 'nap', playerName: 'Khvicha Kvaratskhelia', detail: 'Power shot through the keeper\'s legs.' },
      { id: 'ev_5_7', minute: 89, type: 'GOAL', teamId: 'nap', playerName: 'David Neres', detail: 'Late breakaway lob over Svilar.' },
      { id: 'ev_5_8', minute: 90, type: 'FULLTIME', detail: 'Referee sounds the final whistle. Napoli secure three vital points.' }
    ]
  }
];

export const INITIAL_CHAT: Record<string, ChatMessage[]> = {
  'match_1': [
    { id: 'c1', username: 'JuveBoy99', avatar: '😎', message: 'FORZA JUVE! Yıldız is the next Del Piero!', timestamp: '20:45', teamPreference: 'juv' },
    { id: 'c2', username: 'Interista_Milano', avatar: '🦁', message: 'Lautaro will respond! We have the best midfield.', timestamp: '20:46', teamPreference: 'int' },
    { id: 'c3', username: 'CalcioLover', avatar: '⚽', message: 'This is the best Serie A game of the season easily.', timestamp: '20:46' },
    { id: 'c4', username: 'GleisonWall', avatar: '🛡️', message: 'Bremer is locking down Thuram completely today.', timestamp: '20:47', teamPreference: 'juv' },
    { id: 'c5', username: 'SnakeCharmer', avatar: '🐍', message: 'Çalhanoğlu penalty incoming trust me.', timestamp: '20:48', teamPreference: 'int' }
  ],
  'match_2': [
    { id: 'c2_1', username: 'MilanistaSempre', avatar: '🔴', message: 'Leão needs space. If he starts running they can\'t stop him!', timestamp: '19:05', teamPreference: 'mil' },
    { id: 'c2_2', username: 'Partenopei_10', avatar: '🌋', message: 'Conte dialed in a masterclass. Defensive wall today.', timestamp: '19:06', teamPreference: 'nap' },
    { id: 'c2_3', username: 'PulisicFan', avatar: '🇺🇸', message: 'Captain America lets gooo!', timestamp: '19:10', teamPreference: 'mil' }
  ]
};

// LocalStorage helpers to allow true data reactivity and admin operation persistence!
const LOCAL_STORAGE_KEYS = {
  TEAMS: 'rai_sports_teams',
  MATCHES: 'rai_sports_matches',
  STANDINGS: 'rai_sports_standings',
  CHAT: 'rai_sports_chat',
};

export function getTeams(): Team[] {
  const data = localStorage.getItem(LOCAL_STORAGE_KEYS.TEAMS);
  if (!data) {
    localStorage.setItem(LOCAL_STORAGE_KEYS.TEAMS, JSON.stringify(MOCK_TEAMS));
    return MOCK_TEAMS;
  }
  return JSON.parse(data);
}

export function saveTeams(teams: Team[]): void {
  localStorage.setItem(LOCAL_STORAGE_KEYS.TEAMS, JSON.stringify(teams));
}

export function getMatches(): Match[] {
  const data = localStorage.getItem(LOCAL_STORAGE_KEYS.MATCHES);
  if (!data) {
    localStorage.setItem(LOCAL_STORAGE_KEYS.MATCHES, JSON.stringify(INITIAL_MATCHES));
    return INITIAL_MATCHES;
  }
  return JSON.parse(data);
}

export function saveMatches(matches: Match[]): void {
  localStorage.setItem(LOCAL_STORAGE_KEYS.MATCHES, JSON.stringify(matches));
}

export function getStandings(): LeagueStanding[] {
  const data = localStorage.getItem(LOCAL_STORAGE_KEYS.STANDINGS);
  if (!data) {
    localStorage.setItem(LOCAL_STORAGE_KEYS.STANDINGS, JSON.stringify(INITIAL_STANDING));
    return INITIAL_STANDING;
  }
  return JSON.parse(data);
}

export function saveStandings(standings: LeagueStanding[]): void {
  localStorage.setItem(LOCAL_STORAGE_KEYS.STANDINGS, JSON.stringify(standings));
}

export function getChats(matchId: string): ChatMessage[] {
  const data = localStorage.getItem(LOCAL_STORAGE_KEYS.CHAT);
  const chats = data ? JSON.parse(data) : INITIAL_CHAT;
  return chats[matchId] || [];
}

export function saveChat(matchId: string, messages: ChatMessage[]): void {
  const data = localStorage.getItem(LOCAL_STORAGE_KEYS.CHAT);
  const chats = data ? JSON.parse(data) : { ...INITIAL_CHAT };
  chats[matchId] = messages;
  localStorage.setItem(LOCAL_STORAGE_KEYS.CHAT, JSON.stringify(chats));
}
