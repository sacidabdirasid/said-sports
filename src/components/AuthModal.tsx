import React, { useState } from 'react';
import { User } from '../types';
import { MOCK_TEAMS } from '../data/mockData';
import { X, Mail, Lock, User as UserIcon, ShieldAlert } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (user: User) => void;
}

const AVATARS = ['⚽', '🏆', '🔥', '👑', '🦁', '⚡', '🦉', '🐺', '⭐', '🏟️'];

export default function AuthModal({ isOpen, onClose, onLogin }: AuthModalProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [avatar, setAvatar] = useState('⚽');
  const [favTeam, setFavTeam] = useState('juv');
  const [isAdmin, setIsAdmin] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password || (isSignUp && !username)) {
      setError('Please fill in all required fields.');
      return;
    }

    // Treat any sign-in or sign-up as successful mock authenticate
    const loggedUser: User = {
      username: isSignUp ? username : email.split('@')[0],
      email: email,
      isAdmin: isAdmin,
      avatar: avatar,
      watchlist: []
    };

    // Keep existing user watchlist if signed-in before
    const existingUsers = localStorage.getItem('rai_registered_users');
    let usersList: User[] = existingUsers ? JSON.parse(existingUsers) : [];
    
    const matchedUser = usersList.find(u => u.email === email);
    if (!isSignUp && matchedUser) {
      loggedUser.watchlist = matchedUser.watchlist;
      loggedUser.isAdmin = matchedUser.isAdmin || isAdmin;
      loggedUser.avatar = matchedUser.avatar;
    } else if (isSignUp) {
      // Registering new
      const alreadyExists = usersList.some(u => u.email === email);
      if (alreadyExists) {
        setError('An account with this email already exists.');
        return;
      }
      usersList.push(loggedUser);
      localStorage.setItem('rai_registered_users', JSON.stringify(usersList));
    }

    localStorage.setItem('rai_current_user', JSON.stringify(loggedUser));
    onLogin(loggedUser);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" id="auth-modal-overlay">
      <div 
        className="relative w-full max-w-md overflow-hidden bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl animate-fade-in"
        id="auth-modal"
      >
        {/* Header background glow */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 via-orange-500 to-red-700" />
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 transition-colors rounded-full hover:bg-zinc-900 text-zinc-400 hover:text-white"
          id="close-auth-button"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold tracking-tight text-white flex items-center justify-center gap-1">
              <span className="text-red-500 font-mono">RAI</span> SPORTS
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              {isSignUp ? 'Create a premium pass account' : 'Sign in to access premium streams'}
            </p>
          </div>

          {error && (
            <div className="flex items-start gap-2 p-3 mb-4 text-xs font-medium text-red-400 rounded-lg bg-red-950/40 border border-red-900">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
              <div>
                <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-1.5" htmlFor="username">
                  Username
                </label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <input
                    id="username"
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g. striker99"
                    className="w-full pl-10 pr-4 py-3 text-sm bg-zinc-900 border border-zinc-800 rounded-xl focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 text-white placeholder-zinc-500"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-1.5" htmlFor="email">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pl-10 pr-4 py-3 text-sm bg-zinc-900 border border-zinc-800 rounded-xl focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 text-white placeholder-zinc-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-1.5" htmlFor="password">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 text-sm bg-zinc-900 border border-zinc-800 rounded-xl focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 text-white placeholder-zinc-500"
                />
              </div>
            </div>

            {isSignUp && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-1.5">
                    Select Avatar Badge
                  </label>
                  <div className="grid grid-cols-5 gap-2 p-3 bg-zinc-900 border border-zinc-800 rounded-xl">
                    {AVATARS.map((emoji) => (
                      <button
                        key={emoji}
                        type="button"
                        onClick={() => setAvatar(emoji)}
                        className={`py-2 text-xl rounded-lg transition-transform hover:scale-110 ${
                          avatar === emoji ? 'bg-red-600 border border-red-500' : 'bg-zinc-800/50 hover:bg-zinc-800'
                        }`}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-1.5" htmlFor="favTeam">
                    Favorite Club
                  </label>
                  <select
                    id="favTeam"
                    value={favTeam}
                    onChange={(e) => setFavTeam(e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-zinc-900 border border-zinc-800 rounded-xl focus:outline-none focus:border-red-600 text-white"
                  >
                    {MOCK_TEAMS.map((t) => (
                      <option key={t.id} value={t.id} className="bg-zinc-900">
                        {t.logo} {t.name}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            )}

            {/* Grant admin credentials bypass quickly for the user */}
            <div className="flex items-center gap-2 py-1">
              <input
                id="isAdminCheckbox"
                type="checkbox"
                checked={isAdmin}
                onChange={(e) => setIsAdmin(e.target.checked)}
                className="w-4 h-4 rounded text-red-600 bg-zinc-900 border-zinc-800 focus:ring-red-600 focus:ring-offset-zinc-950"
              />
              <label htmlFor="isAdminCheckbox" className="text-xs text-zinc-400 cursor-pointer select-none">
                Request Administrator/Developer credentials
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 mt-2 font-bold tracking-wider text-sm text-white uppercase bg-red-600 hover:bg-red-700 active:bg-red-800 rounded-xl transition-all shadow-lg hover:shadow-red-600/20"
              id="submit-auth-button"
            >
              {isSignUp ? 'Activate Premium Pass' : 'Sign In Now'}
            </button>
          </form>

          <div className="mt-6 text-center border-t border-zinc-900 pt-5">
            <button
              onClick={() => {
                setIsSignUp(!isSignUp);
                setError('');
              }}
              className="text-xs font-medium text-zinc-400 hover:text-red-500 transition-colors"
              id="toggle-auth-state-button"
            >
              {isSignUp ? 'Already a Premium Member? Sign In' : 'New to Rai Sports? Join Premium Pass'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
