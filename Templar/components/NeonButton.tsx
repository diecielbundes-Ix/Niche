import React from 'react';
import { ArrowRight } from 'lucide-react';

interface NeonButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  color?: 'purple' | 'cyan' | 'pink' | 'green' | 'orange';
  variant?: 'solid' | 'outline';
  className?: string;
  icon?: boolean;
}

const colorMap = {
  purple: {
    border: 'border-purple-500',
    text: 'text-purple-500',
    bg: 'hover:bg-purple-500',
    glow: 'shadow-purple-500/50',
    hoverText: 'hover:text-black',
  },
  cyan: {
    border: 'border-cyan-500',
    text: 'text-cyan-500',
    bg: 'hover:bg-cyan-500',
    glow: 'shadow-cyan-500/50',
    hoverText: 'hover:text-black',
  },
  pink: {
    border: 'border-pink-500',
    text: 'text-pink-500',
    bg: 'hover:bg-pink-500',
    glow: 'shadow-pink-500/50',
    hoverText: 'hover:text-black',
  },
  green: {
    border: 'border-green-500',
    text: 'text-green-500',
    bg: 'hover:bg-green-500',
    glow: 'shadow-green-500/50',
    hoverText: 'hover:text-black',
  },
  orange: {
    border: 'border-orange-500',
    text: 'text-orange-500',
    bg: 'hover:bg-orange-500',
    glow: 'shadow-orange-500/50',
    hoverText: 'hover:text-black',
  },
};

const NeonButton: React.FC<NeonButtonProps> = ({ 
  children, 
  onClick, 
  color = 'purple', 
  variant = 'outline',
  className = '',
  icon = false
}) => {
  const styles = colorMap[color];
  
  return (
    <button
      onClick={onClick}
      className={`
        relative group overflow-hidden px-6 py-3 font-mono font-bold uppercase tracking-wider
        border ${styles.border} transition-all duration-300 ease-out
        ${variant === 'outline' ? 'bg-transparent text-white' : `bg-${color}-500 text-black`}
        hover:shadow-[0_0_20px_rgba(0,0,0,0)] hover:${styles.glow}
        ${styles.bg} ${styles.hoverText}
        flex items-center justify-center gap-2
        ${className}
      `}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {icon && <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />}
      </span>
    </button>
  );
};

export default NeonButton;