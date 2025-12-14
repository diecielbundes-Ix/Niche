import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, AtSign, PenTool } from 'lucide-react';

const Onboarding: React.FC = () => {
  const { user, completeOnboarding } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  
  const [formData, setFormData] = useState({
    name: '',
    handle: '',
    bio: ''
  });

  useEffect(() => {
    // Simulate initial loading "boot sequence"
    const timer = setTimeout(() => {
      setStep(1);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    completeOnboarding(formData);
    navigate('/profile');
  };

  if (!user) return null;

  return (
    <div className="container mx-auto px-6 py-20 min-h-[80vh] flex flex-col items-center justify-center">
      
      {/* Step 0: Boot Sequence */}
      {step === 0 && (
        <div className="text-center space-y-4">
          <div className="w-16 h-16 border-4 border-t-purple-500 border-r-cyan-500 border-b-pink-500 border-l-green-500 rounded-full animate-spin mx-auto" />
          <h2 className="text-2xl font-bold text-white animate-pulse">INITIALIZING USER PROTOCOLS...</h2>
          <div className="font-mono text-green-500 text-sm">
            <p>Allocating memory...</p>
            <p>Decrypting neural pathways...</p>
            <p>Establishing secure link...</p>
          </div>
        </div>
      )}

      {/* Step 1: Form */}
      {step === 1 && (
        <div className="w-full max-w-2xl animate-in fade-in slide-in-from-bottom-10 duration-700">
           <div className="mb-10 text-center">
             <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">COMPLETE PROFILE</h1>
             <p className="text-gray-400">Configure your public-facing persona data.</p>
           </div>

           <form onSubmit={handleSubmit} className="bg-[#111] border border-gray-800 p-8 md:p-12 space-y-8 relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 via-cyan-500 to-pink-500" />
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="space-y-2">
                 <label className="text-xs font-mono uppercase text-gray-500 ml-1">Display Name</label>
                 <div className="relative group">
                   <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-white transition-colors" size={18} />
                   <input
                     type="text"
                     value={formData.name}
                     onChange={(e) => setFormData({...formData, name: e.target.value})}
                     className="w-full bg-black border border-gray-700 text-white pl-12 pr-4 py-3 focus:outline-none focus:border-white transition-colors font-mono"
                     placeholder="John Doe"
                     required
                   />
                 </div>
               </div>

               <div className="space-y-2">
                 <label className="text-xs font-mono uppercase text-gray-500 ml-1">Network Handle</label>
                 <div className="relative group">
                   <AtSign className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-cyan-500 transition-colors" size={18} />
                   <input
                     type="text"
                     value={formData.handle}
                     onChange={(e) => setFormData({...formData, handle: e.target.value})}
                     className="w-full bg-black border border-gray-700 text-white pl-12 pr-4 py-3 focus:outline-none focus:border-cyan-500 transition-colors font-mono"
                     placeholder="@handle"
                     required
                   />
                 </div>
               </div>
             </div>

             <div className="space-y-2">
               <label className="text-xs font-mono uppercase text-gray-500 ml-1">Bio / Status</label>
               <div className="relative group">
                 <PenTool className="absolute left-4 top-4 text-gray-500 group-focus-within:text-pink-500 transition-colors" size={18} />
                 <textarea
                   value={formData.bio}
                   onChange={(e) => setFormData({...formData, bio: e.target.value})}
                   className="w-full bg-black border border-gray-700 text-white pl-12 pr-4 py-3 focus:outline-none focus:border-pink-500 transition-colors font-mono h-32 resize-none"
                   placeholder="Enter your transmission..."
                 />
               </div>
             </div>

             <div className="pt-4">
               <button
                 type="submit"
                 className="w-full bg-white text-black font-bold text-lg uppercase py-4 hover:bg-gray-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.3)]"
               >
                 Finalize Setup
               </button>
             </div>
           </form>
        </div>
      )}
    </div>
  );
};

export default Onboarding;