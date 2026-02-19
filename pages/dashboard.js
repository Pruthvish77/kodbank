import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/router';
import { DollarSign, LogOut, Wallet, TrendingUp, Eye, EyeOff, Sparkles } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const Dashboard = () => {
  const [balance, setBalance] = useState(null);
  const [showBalance, setShowBalance] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const { user, logout } = useAuth();
  const router = useRouter();

  const createConfetti = () => {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b', '#eb4d4b', '#6ab04c'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
      setTimeout(() => {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        document.body.appendChild(confetti);
        
        setTimeout(() => {
          confetti.remove();
        }, 3000);
      }, i * 30);
    }
  };

  const checkBalance = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/auth/getBalance', {
        method: 'GET',
        credentials: 'include'
      });

      const data = await response.json();

      if (response.ok) {
        setBalance(data.balance);
        setShowBalance(true);
        setShowConfetti(true);
        createConfetti();
        
        setTimeout(() => {
          setShowConfetti(false);
        }, 3000);
      } else {
        console.error('Failed to fetch balance');
      }
    } catch (error) {
      console.error('Error fetching balance:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  return (
    <div className="min-h-screen p-4">
      <AnimatePresence>
        {showConfetti && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 pointer-events-none z-50"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 animate-pulse" />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center mb-8"
        >
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Kodbank</h1>
            <p className="text-white/80">Welcome back, {user?.username}!</p>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLogout}
            className="btn-secondary flex items-center space-x-2"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </motion.button>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Balance Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="card col-span-1 md:col-span-2 lg:col-span-2"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
                  <Wallet className="text-white" size={24} />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-white">Account Balance</h2>
                  <p className="text-white/60 text-sm">Your current balance</p>
                </div>
              </div>
              
              {balance !== null && (
                <button
                  onClick={() => setShowBalance(!showBalance)}
                  className="text-white/60 hover:text-white transition-colors"
                >
                  {showBalance ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              )}
            </div>

            <div className="mb-6">
              {balance !== null ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-4xl font-bold text-white"
                >
                  {showBalance ? (
                    <span className="flex items-center">
                      <DollarSign className="mr-2" size={32} />
                      {parseFloat(balance).toLocaleString('en-US', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                      })}
                      {showConfetti && <Sparkles className="ml-2 text-yellow-400 animate-pulse" size={24} />}
                    </span>
                  ) : (
                    <span className="flex items-center">
                      <EyeOff className="mr-2" size={24} />
                      ••••••••
                    </span>
                  )}
                </motion.div>
              ) : (
                <div className="text-white/60 text-lg">
                  Click "Check Balance" to view your balance
                </div>
              )}
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={checkBalance}
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center space-x-2"
            >
              {loading ? (
                <div className="spinner"></div>
              ) : (
                <>
                  <TrendingUp size={20} />
                  <span>Check Balance</span>
                </>
              )}
            </motion.button>
          </motion.div>

          {/* User Info Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="card"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-3 bg-gradient-to-r from-green-500 to-teal-600 rounded-lg">
                <DollarSign className="text-white" size={24} />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-white">Account Info</h2>
                <p className="text-white/60 text-sm">Your details</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-white/60 text-sm">Username</p>
                <p className="text-white font-medium">{user?.username}</p>
              </div>
              
              <div>
                <p className="text-white/60 text-sm">Role</p>
                <p className="text-white font-medium capitalize">{user?.role}</p>
              </div>
              
              <div>
                <p className="text-white/60 text-sm">Account Type</p>
                <p className="text-white font-medium">Premium</p>
              </div>
            </div>
          </motion.div>

          {/* Quick Actions Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="card"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-3 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg">
                <TrendingUp className="text-white" size={24} />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-white">Quick Actions</h2>
                <p className="text-white/60 text-sm">Manage your account</p>
              </div>
            </div>

            <div className="space-y-3">
              <button className="w-full text-left p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-white">
                <p className="font-medium">Transaction History</p>
                <p className="text-sm text-white/60">View your recent transactions</p>
              </button>
              
              <button className="w-full text-left p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-white">
                <p className="font-medium">Account Settings</p>
                <p className="text-sm text-white/60">Update your profile</p>
              </button>
              
              <button className="w-full text-left p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-white">
                <p className="font-medium">Support</p>
                <p className="text-sm text-white/60">Get help with your account</p>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
