import React, { useState } from 'react';
import { Gamepad2, Trophy, Wallet, User, LogOut, Dices, Spade, Star, Crown, Diamond } from 'lucide-react';

const App = () => {
  const [user, setUser] = useState(null);
  const [showAuth, setShowAuth] = useState('login');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [balance, setBalance] = useState(10000);

  // Auth form states
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupUsername, setSignupUsername] = useState('');

  const categories = [
    { id: 'all', name: 'All Games', icon: Gamepad2 },
    { id: 'slots', name: 'Slots', icon: Star },
    { id: 'cards', name: 'Card Games', icon: Spade },
    { id: 'dice', name: 'Dice Games', icon: Dices },
    { id: 'live', name: 'Live Casino', icon: Crown }
  ];

  const games = [
    { id: 1, name: 'Mega Fortune', category: 'slots', image: '🎰', color: 'from-yellow-500 to-orange-500' },
    { id: 2, name: 'Blackjack Pro', category: 'cards', image: '🃏', color: 'from-gray-700 to-gray-900' },
    { id: 3, name: 'Lucky Dice', category: 'dice', image: '🎲', color: 'from-red-500 to-pink-500' },
    { id: 4, name: 'Roulette Royale', category: 'live', image: '🎡', color: 'from-green-500 to-emerald-600' },
    { id: 5, name: 'Diamond Slots', category: 'slots', image: '💎', color: 'from-blue-500 to-cyan-500' },
    { id: 6, name: 'Poker Master', category: 'cards', image: '♠️', color: 'from-purple-500 to-indigo-600' },
    { id: 7, name: 'Craps Fever', category: 'dice', image: '🎯', color: 'from-orange-500 to-red-500' },
    { id: 8, name: 'Baccarat Live', category: 'live', image: '👔', color: 'from-indigo-500 to-purple-600' },
    { id: 9, name: 'Golden Spin', category: 'slots', image: '⭐', color: 'from-yellow-400 to-yellow-600' },
    { id: 10, name: 'Texas Hold\'em', category: 'cards', image: '🤠', color: 'from-amber-600 to-orange-700' },
    { id: 11, name: 'Sic Bo', category: 'dice', image: '🀄', color: 'from-red-600 to-rose-700' },
    { id: 12, name: 'Live Dealer VIP', category: 'live', image: '👑', color: 'from-purple-600 to-pink-600' }
  ];

  const handleLogin = () => {
    if (loginEmail && loginPassword) {
      setUser({ email: loginEmail, username: loginEmail.split('@')[0] });
      setLoginEmail('');
      setLoginPassword('');
    }
  };

  const handleSignup = () => {
    if (signupEmail && signupPassword && signupUsername) {
      setUser({ email: signupEmail, username: signupUsername });
      setSignupEmail('');
      setSignupPassword('');
      setSignupUsername('');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setBalance(10000);
  };

  const playGame = (game) => {
    const win = Math.random() > 0.5;
    const amount = Math.floor(Math.random() * 500) + 100;
    
    if (win) {
      setBalance(prev => prev + amount);
      alert(`🎉 Congratulations! You won ${amount} points playing ${game.name}!`);
    } else {
      setBalance(prev => Math.max(0, prev - amount));
      alert(`😔 You lost ${amount} points in ${game.name}. Better luck next time!`);
    }
  };

  const filteredGames = selectedCategory === 'all' 
    ? games 
    : games.filter(g => g.category === selectedCategory);

  // Auth Screen
  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItaDJ2LTJoLTJ6bTAgNHYyaDJ2LTJoLTJ6bS0yIDJoMnYtMmgtMnYyem0wLTRoMnYtMmgtMnYyem0tMiAyaDJ2LTJoLTJ2MnptMC00aDJ2LTJoLTJ2MnptLTIgMmgydi0yaC0ydjJ6bTAtNGgydi0yaC0ydjJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-20"></div>
        
        <div className="relative w-full max-w-md">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Diamond className="w-12 h-12 text-purple-400" />
            </div>
            <h1 className="text-5xl font-bold text-white mb-2">WiseXBet</h1>
            <p className="text-purple-300">Premium Casino Experience</p>
          </div>

          <div className="bg-gray-800 bg-opacity-50 backdrop-blur-lg rounded-2xl shadow-2xl overflow-hidden border border-purple-500/20">
            <div className="flex">
              <button
                onClick={() => setShowAuth('login')}
                className={`flex-1 py-4 font-semibold transition ${
                  showAuth === 'login'
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-700/50 text-gray-300 hover:bg-gray-700'
                }`}
              >
                Login
              </button>
              <button
                onClick={() => setShowAuth('signup')}
                className={`flex-1 py-4 font-semibold transition ${
                  showAuth === 'signup'
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-700/50 text-gray-300 hover:bg-gray-700'
                }`}
              >
                Sign Up
              </button>
            </div>

            <div className="p-8">
              {showAuth === 'login' ? (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Password
                    </label>
                    <input
                      type="password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="••••••••"
                    />
                  </div>
                  <button
                    onClick={handleLogin}
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition shadow-lg"
                  >
                    Login
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Username
                    </label>
                    <input
                      type="text"
                      value={signupUsername}
                      onChange={(e) => setSignupUsername(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="coolplayer123"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={signupEmail}
                      onChange={(e) => setSignupEmail(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Password
                    </label>
                    <input
                      type="password"
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="••••••••"
                    />
                  </div>
                  <button
                    onClick={handleSignup}
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition shadow-lg"
                  >
                    Create Account
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Main Dashboard
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black">
      {/* Header */}
      <header className="bg-gray-900/80 backdrop-blur-md border-b border-purple-500/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Diamond className="w-8 h-8 text-purple-400" />
              <h1 className="text-2xl font-bold text-white">WiseXBet</h1>
            </div>

            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2 bg-gray-800 px-4 py-2 rounded-lg">
                <Wallet className="w-5 h-5 text-yellow-400" />
                <span className="text-white font-semibold">{balance.toLocaleString()}</span>
                <span className="text-gray-400 text-sm">pts</span>
              </div>

              <div className="flex items-center space-x-2 bg-gray-800 px-4 py-2 rounded-lg">
                <User className="w-5 h-5 text-purple-400" />
                <span className="text-white">{user.username}</span>
              </div>

              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition"
              >
                <LogOut className="w-5 h-5 text-white" />
                <span className="text-white">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Welcome to the Casino Floor
          </h2>
          <p className="text-xl text-white/90 mb-6">
            Play your favorite games and win big with demo points!
          </p>
          <div className="flex items-center justify-center space-x-4">
            <div className="bg-white/10 backdrop-blur px-6 py-3 rounded-lg">
              <Trophy className="w-6 h-6 text-yellow-400 inline mr-2" />
              <span className="text-white font-semibold">Top Player: {user.username}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex space-x-3 overflow-x-auto pb-4">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold whitespace-nowrap transition ${
                  selectedCategory === cat.id
                    ? 'bg-purple-600 text-white shadow-lg'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Games Grid */}
      <div className="max-w-7xl mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredGames.map((game) => (
            <div
              key={game.id}
              className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:scale-105 cursor-pointer group"
              onClick={() => playGame(game)}
            >
              <div className={`bg-gradient-to-br ${game.color} h-48 flex items-center justify-center text-7xl relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition"></div>
                <span className="relative z-10">{game.image}</span>
              </div>
              <div className="p-4">
                <h3 className="text-white font-bold text-lg mb-2">{game.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-sm capitalize">{game.category}</span>
                  <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition">
                    Play Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;