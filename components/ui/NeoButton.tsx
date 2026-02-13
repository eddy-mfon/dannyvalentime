import * as React from 'react';

interface NeoButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'pink' | 'purple' | 'white' | 'black';
  children: React.ReactNode;
}

export const NeoButton: React.FC<NeoButtonProps> = ({
  variant = 'white',
  className = '',
  children,
  ...props
}) => {
  const bgColors = {
    pink: 'bg-[#ff90e8] text-black',
    purple: 'bg-[#b592fd] text-black',
    white: 'bg-white text-black',
    black: 'bg-black text-white',
  };

  return (
    <button
      className={`
        ${bgColors[variant]} 
        border-4 border-black 
        px-6 py-3 
        font-bold 
        uppercase 
        tracking-wider 
        neo-shadow 
        neo-shadow-hover 
        transition-all 
        duration-200 
        active:translate-x-2 
        active:translate-y-2 
        active:shadow-none
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
};