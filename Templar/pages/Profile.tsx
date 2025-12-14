import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Shield, Settings, PenTool, LogOut, Cpu } from 'lucide-react';

const Profile: React.FC = () => {
  const { user, signOut, becomeCreator } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    navigate('/signin');
    return null;
  }

  const handleSignOut = () => {
    signOut();
    navigate('/');
  };

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="max-w-4xl mx-auto">
        
        {/* Profile Header */}
        <div className="flex flex-col md:flex-row gap-8 items-start mb-16">
          <div className="relative">
            <div className={`w-32 h-32 md:w-40 md:h-40 rounded-lg overflow-hidden border-2 ${user.isCreator ? 'border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.4)]' : 'border-gray-700'}`}>
              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
            </div>
            {user.isCreator && (
              <div className="absolute -bottom-3 -right-3 bg-purple-500 text-black text-xs font-bold px-3 py-1 uppercase tracking-wider transform rotate-3 border border-black">
                Creator
              </div>
            )}
          </div>

          <div className="flex-grow">
            <h1 className="text-4xl font-bold text-white mb-2">{user.name}</h1>
            <p className="text-cyan-400 font-mono mb-4">{user.handle}</p>
            <p className="text-gray-400 max-w-lg mb-6 leading-relaxed">
              {user.bio || "No bio data found in local storage."}
            </p>
            
            <div className="flex gap-4">
               <button className="flex items-center gap-2 px-4 py-2 bg-[#111] border border-gray-800 hover:border-white transition-colors text-sm font-mono uppercase text-gray-300 hover:text-white">
                 <Settings size={16} /> Edit Profile
               </button>
               <button 
                 onClick={handleSignOut}
                 className="flex items-center gap-2 px-4 py-2 bg-[#111] border border-gray-800 hover:border-red-500 transition-colors text-sm font-mono uppercase text-gray-300 hover:text-red-500"
               >
                 <LogOut size={16} /> Disconnect
               </button>
            </div>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Stats / Info Card */}
          <div className="bg-[#0a0a0a] border border-gray-800 p-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Shield size={64} />
            </div>
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Shield className="text-green-500" size={20} /> ACCOUNT STATUS
            </h3>
            <div className="space-y-4 font-mono text-sm">
              <div className="flex justify-between border-b border-gray-900 pb-2">
                <span className="text-gray-500">Access Level</span>
                <span className={user.isCreator ? 'text-purple-400' : 'text-white'}>
                  {user.isCreator ? 'Level 5 (Creator)' : 'Level 1 (Reader)'}
                </span>
              </div>
              <div className="flex justify-between border-b border-gray-900 pb-2">
                <span className="text-gray-500">ID String</span>
                <span className="text-gray-300">{user.id}</span>
              </div>
              <div className="flex justify-between border-b border-gray-900 pb-2">
                <span className="text-gray-500">Email Link</span>
                <span className="text-gray-300">{user.email}</span>
              </div>
            </div>
          </div>

          {/* Creator Action Card */}
          <div className={`
            border p-8 relative overflow-hidden transition-all duration-300
            ${user.isCreator 
              ? 'bg-purple-900/10 border-purple-500/30' 
              : 'bg-[#0a0a0a] border-gray-800'}
          `}>
            {user.isCreator ? (
               // Already a creator
               <>
                 <div className="absolute -right-10 -top-10 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl" />
                 <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2 relative z-10">
                   <Cpu className="text-purple-500" size={20} /> CREATOR DASHBOARD
                 </h3>
                 <p className="text-gray-400 mb-6 text-sm relative z-10">
                   You have full write access to the repository. Manage your serials and analytics here.
                 </p>
                 <div className="grid grid-cols-2 gap-4 relative z-10">
                   <button className="bg-purple-600 hover:bg-purple-500 text-white py-3 font-bold uppercase text-xs tracking-wider transition-colors">
                     New Project
                   </button>
                   <button className="bg-black border border-purple-500/50 hover:border-purple-500 text-purple-400 py-3 font-bold uppercase text-xs tracking-wider transition-colors">
                     Analytics
                   </button>
                 </div>
               </>
            ) : (
               // Become a creator
               <>
                 <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                   <PenTool className="text-gray-500" size={20} /> CREATOR PROTOCOL
                 </h3>
                 <p className="text-gray-400 mb-6 text-sm">
                   Elevate your clearance level to begin publishing your own data streams to the network.
                 </p>
                 <button 
                   onClick={becomeCreator}
                   className="w-full border border-dashed border-gray-600 hover:border-purple-500 hover:text-purple-400 text-gray-500 py-4 uppercase font-mono tracking-wider transition-all duration-300 flex items-center justify-center gap-2 group"
                 >
                   <PenTool size={16} /> Initialize Creator Mode
                 </button>
               </>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Profile;