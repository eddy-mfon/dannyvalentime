import * as React from 'react';
const { useState } = React;

interface TooltipProps {
  content: string;
  children: React.ReactNode;
  position?: 'top' | 'bottom';
}

export const Tooltip: React.FC<TooltipProps> = ({ content, children, position = 'top' }) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
      onFocus={() => setIsVisible(true)}
      onBlur={() => setIsVisible(false)}
    >
      {children}
      {isVisible && (
        <div
          className={`
            absolute left-1/2 -translate-x-1/2 z-50 w-max max-w-[200px]
            bg-black text-white text-xs font-mono py-1 px-2 border-2 border-white neo-shadow
            ${position === 'top' ? '-top-10 mb-2' : 'top-full mt-2'}
            animate-slide-in
          `}
        >
          {content}
        </div>
      )}
    </div>
  );
};