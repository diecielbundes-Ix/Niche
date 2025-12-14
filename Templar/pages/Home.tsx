import React from 'react';
import NeonButton from '../components/NeonButton';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-[calc(100vh-80px)] flex flex-col items-center justify-center overflow-hidden">
      
      {/* Background Wireframe Effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-10" 
             style={{ 
               backgroundImage: 'linear-gradient(rgba(168, 85, 247, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.3) 1px, transparent 1px)',
               backgroundSize: '50px 50px',
               transform: 'perspective(1000px) rotateX(60deg) translateY(-100px) scale(1.5)'
             }} 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        
        <div className="inline-block mb-4">
          <span className="text-cyan-400 font-mono text-sm tracking-[0.2em] uppercase border border-cyan-500/30 px-3 py-1 bg-cyan-950/20 backdrop-blur-sm rounded-full">
            System Online
          </span>
        </div>

        <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 tracking-tight">
          WEAVE THE <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-cyan-500 to-pink-500 animate-pulse-slow">
            NEON FUTURE
          </span>
        </h1>

        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light">
          Exploring the intersection of humanity and technology through cyberpunk fiction and digital philosophy.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <NeonButton 
            color="purple" 
            onClick={() => navigate('/works')}
            icon
          >
            Explore Works
          </NeonButton>
          <NeonButton 
            color="cyan" 
            onClick={() => navigate('/read')}
            icon
          >
            Start Reading
          </NeonButton>
        </div>

      </div>

      {/* Decorative Elements */}
      <div className="absolute left-10 bottom-20 hidden md:block w-px h-32 bg-gradient-to-b from-transparent via-pink-500 to-transparent" />
      <div className="absolute right-10 top-20 hidden md:block w-px h-32 bg-gradient-to-b from-transparent via-green-500 to-transparent" />
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-gray-600">
        <div className="w-1 h-8 rounded-full border border-gray-700 p-1 flex justify-center">
          <div className="w-full h-2 bg-gray-500 rounded-full" />
        </div>
      </div>
    </div>
  );
};

export default Home;