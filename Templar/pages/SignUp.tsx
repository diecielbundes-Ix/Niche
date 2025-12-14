import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowRight, Lock, Mail } from 'lucide-react';

const SignUp: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password && password === confirmPass) {
      signUp(email);
      navigate('/onboarding');
    }
  };

  return (
    <div className="container mx-auto px-6 py-20 flex justify-center items-center min-h-[80vh]">
      <div className="w-full max-w-md relative">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 blur-xl opacity-50" />
        
        <div className="relative bg-black border border-gray-800 p-8 md:p-12 shadow-2xl">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">NEW UPLINK</h2>
            <p className="text-gray-500 font-mono text-sm">Create a new identity on the network.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-mono uppercase text-gray-500 ml-1">Identity (Email)</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-cyan-500 transition-colors" size={18} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#111] border border-gray-800 text-white pl-12 pr-4 py-3 focus:outline-none focus:border-cyan-500 transition-colors font-mono"
                  placeholder="user@net.link"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono uppercase text-gray-500 ml-1">Passcode</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-purple-500 transition-colors" size={18} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#111] border border-gray-800 text-white pl-12 pr-4 py-3 focus:outline-none focus:border-purple-500 transition-colors font-mono"
                  placeholder="Create passcode"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono uppercase text-gray-500 ml-1">Confirm Passcode</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-purple-500 transition-colors" size={18} />
                <input
                  type="password"
                  value={confirmPass}
                  onChange={(e) => setConfirmPass(e.target.value)}
                  className="w-full bg-[#111] border border-gray-800 text-white pl-12 pr-4 py-3 focus:outline-none focus:border-purple-500 transition-colors font-mono"
                  placeholder="Repeat passcode"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-cyan-500 text-black font-bold font-mono uppercase py-4 hover:bg-cyan-400 transition-colors flex items-center justify-center gap-2 group mt-4 shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)]"
            >
              Establish Connection <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-gray-500 text-sm">
              Already connected?{' '}
              <Link to="/signin" className="text-purple-500 hover:text-purple-400 underline decoration-1 underline-offset-4">
                Access existing terminal
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;