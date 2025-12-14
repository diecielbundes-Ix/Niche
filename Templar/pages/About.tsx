import React from 'react';
import { Mail, Twitter, Github, PenTool } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-12">
      <div className="flex flex-col lg:flex-row gap-16 items-start">
        
        {/* Profile Image Section */}
        <div className="w-full lg:w-1/3 relative group">
          <div className="absolute inset-0 bg-orange-500 rounded-lg translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300" />
          <div className="relative border border-orange-500 bg-black p-2">
             <div className="aspect-[3/4] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-500">
               <img 
                 src="https://picsum.photos/600/800?grayscale" 
                 alt="Author Portrait" 
                 className="w-full h-full object-cover"
               />
             </div>
             {/* Tech Overlay */}
             <div className="absolute bottom-6 left-6 bg-black/80 backdrop-blur-sm border border-orange-500/50 p-3">
               <p className="font-mono text-xs text-orange-400">ID: A.VOSS</p>
               <p className="font-mono text-xs text-orange-400">STATUS: ACTIVE</p>
             </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="w-full lg:w-2/3">
          <h1 className="text-5xl font-bold text-white mb-8">
            BEHIND THE <span className="text-orange-500">SCREEN</span>
          </h1>

          <div className="space-y-6 text-gray-300 leading-relaxed text-lg font-light">
            <p>
              I write stories about broken people in high-tech worlds. My work explores the intersection of consciousness, artificial intelligence, and what it means to be human when the definition of "human" is constantly being patched.
            </p>
            <p>
              Based in the rain-slicked streets of Seattle, I spend my time coding by day and worldbuilding by night. I believe that science fiction isn't just about the future—it's about the magnifying glass we hold up to the present.
            </p>
          </div>

          <div className="mt-12">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-orange-500 rounded-full" />
              TRANSMISSION CHANNELS
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <a href="#" className="group flex items-center gap-4 p-4 border border-gray-800 hover:border-cyan-500 bg-[#111] transition-all duration-300">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-900 group-hover:bg-cyan-500/20 group-hover:text-cyan-400 transition-colors">
                  <Twitter size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Twitter / X</p>
                  <p className="text-white font-mono group-hover:text-cyan-400">@NeonVoss</p>
                </div>
              </a>

              <a href="#" className="group flex items-center gap-4 p-4 border border-gray-800 hover:border-purple-500 bg-[#111] transition-all duration-300">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-900 group-hover:bg-purple-500/20 group-hover:text-purple-400 transition-colors">
                  <Github size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">GitHub</p>
                  <p className="text-white font-mono group-hover:text-purple-400">github.com/voss</p>
                </div>
              </a>

              <a href="#" className="group flex items-center gap-4 p-4 border border-gray-800 hover:border-pink-500 bg-[#111] transition-all duration-300">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-900 group-hover:bg-pink-500/20 group-hover:text-pink-400 transition-colors">
                  <PenTool size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Newsletter</p>
                  <p className="text-white font-mono group-hover:text-pink-400">Substack</p>
                </div>
              </a>

              <a href="mailto:hello@alexvoss.com" className="group flex items-center gap-4 p-4 border border-gray-800 hover:border-green-500 bg-[#111] transition-all duration-300">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-900 group-hover:bg-green-500/20 group-hover:text-green-400 transition-colors">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="text-white font-mono group-hover:text-green-400">hello@alexvoss.com</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;