import React, { useState, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Twitter, Github, Mail, User as UserIcon, LogOut } from 'lucide-react';
import { NAV_ITEMS } from '../constants';
import { useAuth } from '../context/AuthContext';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const handleSignOut = () => {
    signOut();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-purple-500 selection:text-white flex flex-col font-sans">
      {/* Header */}
      <header 
        className={`
          fixed top-0 left-0 right-0 z-50 transition-all duration-300
          ${scrolled ? 'bg-black/90 backdrop-blur-md' : 'bg-black'}
        `}
      >
        <div className="h-[1px] w-full bg-gradient-to-r from-purple-500 via-cyan-500 to-pink-500" />
        
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <NavLink to="/" className="group flex items-center gap-2">
            <div className="w-8 h-8 border-2 border-white group-hover:border-purple-500 rotate-45 transition-colors duration-300 shadow-[0_0_10px_rgba(255,255,255,0.2)] group-hover:shadow-purple-500/50" />
            <span className="text-xl font-bold tracking-tight text-white group-hover:text-purple-100 transition-colors">
              ALEX <span className="text-gray-400 group-hover:text-white transition-colors">VOSS</span>
            </span>
          </NavLink>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `
                  relative py-2 text-sm font-medium tracking-wide uppercase transition-colors duration-300
                  ${isActive ? 'text-white' : 'text-gray-400'}
                  ${item.color}
                  group
                `}
              >
                {item.label}
                <span className={`
                  absolute bottom-0 left-0 w-full h-[2px] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left
                  ${item.color.replace('hover:text-', 'bg-')} 
                `} />
              </NavLink>
            ))}
          </nav>

          {/* User Section (Desktop) */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                <NavLink to="/profile" className="flex items-center gap-2 group cursor-pointer">
                  <div className="w-8 h-8 rounded bg-gray-800 overflow-hidden border border-gray-700 group-hover:border-purple-500 transition-colors">
                    <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover" />
                  </div>
                  <span className="text-sm font-mono text-gray-300 group-hover:text-white transition-colors">{user.name || 'User'}</span>
                </NavLink>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <NavLink 
                  to="/signin" 
                  className="text-sm font-mono uppercase tracking-wider text-gray-400 hover:text-white transition-colors"
                >
                  Sign In
                </NavLink>
                <NavLink 
                  to="/signup" 
                  className="px-4 py-2 border border-purple-500 text-purple-500 hover:bg-purple-500 hover:text-black transition-all duration-300 text-sm font-mono uppercase tracking-wider font-bold"
                >
                  Join
                </NavLink>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-white hover:text-purple-500 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        <div className={`
          md:hidden fixed inset-0 bg-black z-40 top-[81px] transition-transform duration-300 ease-in-out
          ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}
        `}>
          <div className="flex flex-col p-8 gap-6 h-full">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `
                  text-3xl font-bold uppercase tracking-wider
                  ${isActive ? 'text-white pl-4 border-l-4' : 'text-gray-600'}
                  ${item.color}
                  ${isActive ? item.borderColor.replace('group-hover:', '') : ''}
                  transition-all duration-300
                `}
              >
                {item.label}
              </NavLink>
            ))}

            <div className="mt-auto border-t border-gray-800 pt-8">
              {user ? (
                <div className="space-y-4">
                   <NavLink to="/profile" className="flex items-center gap-3 text-xl font-bold text-white">
                     <div className="w-10 h-10 rounded bg-gray-800 overflow-hidden border border-gray-700">
                        <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover" />
                     </div>
                     Profile
                   </NavLink>
                   <button 
                    onClick={handleSignOut}
                    className="flex items-center gap-2 text-red-500 font-mono uppercase tracking-wider mt-4"
                   >
                     <LogOut size={16} /> Sign Out
                   </button>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  <NavLink 
                    to="/signin" 
                    className="text-center py-3 border border-gray-700 text-white font-mono uppercase tracking-wider"
                  >
                    Sign In
                  </NavLink>
                  <NavLink 
                    to="/signup" 
                    className="text-center py-3 bg-purple-600 text-black font-bold font-mono uppercase tracking-wider hover:bg-purple-500"
                  >
                    Join the Network
                  </NavLink>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-black relative mt-20">
        <div className="h-[1px] w-full bg-gradient-to-r from-green-500 via-orange-500 to-purple-500" />
        <div className="container mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            
            <div className="text-center md:text-left">
              <h3 className="text-xl font-bold text-white mb-2">NEON INK</h3>
              <p className="text-gray-500 text-sm">
                &copy; {new Date().getFullYear()} Alex Voss. All rights reserved.
              </p>
            </div>

            <div className="flex gap-6">
              <a href="#" className="w-10 h-10 border border-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:border-cyan-500 hover:shadow-cyan-500/30 transition-all duration-300 bg-[#111]">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 border border-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:text-purple-400 hover:border-purple-500 hover:shadow-purple-500/30 transition-all duration-300 bg-[#111]">
                <Github size={18} />
              </a>
              <a href="#" className="w-10 h-10 border border-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:text-pink-400 hover:border-pink-500 hover:shadow-pink-500/30 transition-all duration-300 bg-[#111]">
                <Mail size={18} />
              </a>
            </div>
          </div>
          
          {/* Subtle grid pattern for footer */}
          <div className="absolute inset-0 pointer-events-none opacity-5" 
               style={{ 
                 backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)',
                 backgroundSize: '40px 40px'
               }} 
          />
        </div>
      </footer>
    </div>
  );
};

export default Layout;