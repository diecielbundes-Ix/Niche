import React from 'react';
import { LORE_CATEGORIES } from '../constants';
import * as Icons from 'lucide-react';

const Worldbuilding: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-12">
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">DATABASE ACCESS</h2>
        <p className="text-gray-400 max-w-xl mx-auto">
          Accessing restricted files from the Neo-Tokyo repository. Clearance Level 5 required.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative">
        
        {/* Decorative Grid Lines - pseudo connecting lines */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gray-900" />
        <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-gray-900" />

        {LORE_CATEGORIES.map((category, index) => {
          // Dynamic Icon component
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const IconComponent = (Icons as any)[category.icon.charAt(0).toUpperCase() + category.icon.slice(1)] || Icons.Box;
          
          const colors: Record<string, string> = {
             purple: 'border-purple-500 text-purple-500 shadow-purple-500/20',
             cyan: 'border-cyan-500 text-cyan-500 shadow-cyan-500/20',
             pink: 'border-pink-500 text-pink-500 shadow-pink-500/20',
             green: 'border-green-500 text-green-500 shadow-green-500/20',
             orange: 'border-orange-500 text-orange-500 shadow-orange-500/20',
          }

          const hoverColors: Record<string, string> = {
            purple: 'group-hover:shadow-purple-500/40 group-hover:border-purple-400',
            cyan: 'group-hover:shadow-cyan-500/40 group-hover:border-cyan-400',
            pink: 'group-hover:shadow-pink-500/40 group-hover:border-pink-400',
            green: 'group-hover:shadow-green-500/40 group-hover:border-green-400',
            orange: 'group-hover:shadow-orange-500/40 group-hover:border-orange-400',
          }

          return (
            <div 
              key={category.id} 
              className={`
                group relative bg-black p-8 border border-gray-800 transition-all duration-300
                hover:-translate-y-1 z-10
                ${hoverColors[category.color]}
                hover:shadow-[0_0_30px_rgba(0,0,0,0.5)]
              `}
            >
              {/* Corner Accents */}
              <div className={`absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 transition-colors duration-300 ${colors[category.color].split(' ')[0]}`} />
              <div className={`absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 transition-colors duration-300 ${colors[category.color].split(' ')[0]}`} />
              <div className={`absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 transition-colors duration-300 ${colors[category.color].split(' ')[0]}`} />
              <div className={`absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 transition-colors duration-300 ${colors[category.color].split(' ')[0]}`} />

              <div className="flex items-start justify-between mb-6">
                <div className={`p-3 border rounded-sm bg-black ${colors[category.color]}`}>
                  <IconComponent size={24} />
                </div>
                <span className="font-mono text-xs text-gray-600 group-hover:text-white transition-colors">
                  SECURE FILE #{category.id.padStart(3, '0')}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-white mb-2 group-hover:tracking-wider transition-all duration-300">
                {category.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {category.description}
              </p>

              {/* Scanline effect on hover */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-0 group-hover:opacity-10 transition-opacity duration-300">
                <div className="w-full h-[5px] bg-white animate-scanline blur-[2px]" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Worldbuilding;