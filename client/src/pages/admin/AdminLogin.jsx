import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import api from '../../api';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/auth/login', { email, password });
      localStorage.setItem('adminToken', res.data.token);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-[#0a0f1a]">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md p-8 rounded-2xl bg-slate-900/50 border border-slate-800/50 backdrop-blur-md"
      >
        <h1 className="text-2xl font-bold text-white mb-2">Admin Login</h1>
        <p className="text-slate-400 text-sm mb-8">Sign in to manage your portfolio</p>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm"
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="text-slate-400 text-sm mb-1 block">Email</label>
            <input
              type="email" required value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-[#0a0f1a] border border-slate-800 rounded-lg
                       text-white focus:border-purple-500 focus:outline-none transition-colors"
            />
          </div>
          <div>
            <label className="text-slate-400 text-sm mb-1 block">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'} required value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 pr-12 bg-[#0a0f1a] border border-slate-800 rounded-lg
                         text-white focus:border-purple-500 focus:outline-none transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-purple-300 transition-colors p-1"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <button
            type="submit" disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-semibold rounded-lg
                     hover:opacity-90 transition-all disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <button
          onClick={() => setShowForgot(true)}
          className="mt-4 text-sm text-slate-500 hover:text-purple-300 transition-colors w-full text-center"
        >
          Forgot Password?
        </button>
      </motion.div>

      {/* Forgot Password Modal */}
      <AnimatePresence>
        {showForgot && (
          <ForgotPasswordModal onClose={() => setShowForgot(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}

function ForgotPasswordModal({ onClose }) {
  const [answer, setAnswer] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [step, setStep] = useState(1);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleVerify = (e) => {
    e.preventDefault();
    if (answer.trim().toLowerCase() === 'abhishek') {
      setStep(2);
      setError('');
    } else {
      setError('Incorrect answer. Try again.');
    }
  };

  const handleReset = async (e) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
      await api.post('/auth/reset-password', { securityAnswer: answer, newPassword });
      setSuccess(true);
      setError('');
    } catch (err) {
      setError(err.response?.data?.error || 'Reset failed');
    }
    setLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-slate-900 border border-slate-800 w-full max-w-sm rounded-xl p-6"
      >
        <h3 className="text-lg font-bold text-white mb-1">Forgot Password</h3>
        <p className="text-slate-500 text-sm mb-5">Answer the security question to reset</p>

        {error && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
            {error}
          </div>
        )}

        {success ? (
          <div className="text-center py-4">
            <p className="text-green-400 mb-4">Password reset successfully!</p>
            <button onClick={onClose}
              className="px-5 py-2 bg-gradient-to-r from-purple-500 to-cyan-500 text-white rounded-lg text-sm">
              Back to Login
            </button>
          </div>
        ) : step === 1 ? (
          <form onSubmit={handleVerify} className="space-y-4">
            <div>
              <label className="text-slate-400 text-sm mb-1 block">What is your crush name?</label>
              <input
                type="text" required value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                className="w-full px-4 py-3 bg-[#0a0f1a] border border-slate-800 rounded-lg
                         text-white focus:border-purple-500 focus:outline-none"
                placeholder="Enter answer..."
              />
            </div>
            <div className="flex gap-3">
              <button type="submit"
                className="flex-1 py-2.5 bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-semibold rounded-lg text-sm">
                Verify
              </button>
              <button type="button" onClick={onClose}
                className="px-4 py-2.5 border border-slate-700 text-slate-400 rounded-lg text-sm hover:text-white">
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleReset} className="space-y-4">
            <div>
              <label className="text-slate-400 text-sm mb-1 block">New Password</label>
              <div className="relative">
                <input
                  type={showNewPassword ? 'text' : 'password'} required value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-4 py-3 pr-12 bg-[#0a0f1a] border border-slate-800 rounded-lg
                           text-white focus:border-purple-500 focus:outline-none"
                  placeholder="Enter new password..."
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-purple-300 transition-colors p-1"
                >
                  {showNewPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>
            <div className="flex gap-3">
              <button type="submit" disabled={loading}
                className="flex-1 py-2.5 bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-semibold rounded-lg text-sm disabled:opacity-50">
                {loading ? 'Resetting...' : 'Reset Password'}
              </button>
              <button type="button" onClick={onClose}
                className="px-4 py-2.5 border border-slate-700 text-slate-400 rounded-lg text-sm hover:text-white">
                Cancel
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </motion.div>
  );
}
