import React from 'react';

interface GreenWaveDividerProps {
  fillBottom?: string;
  accentTone?: 'apple' | 'office';
  className?: string;
}

export function GreenWaveDivider({
  fillBottom = '#F3EFF5',
  accentTone = 'apple',
  className = '',
}: GreenWaveDividerProps) {
  const accentColor = accentTone === 'office' ? '#3F7D20' : '#72B01D';
  return (
    <div aria-hidden="true" className={`w-full overflow-hidden leading-none select-none ${className}`}>
      <svg
        viewBox="0 0 1440 84"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-[36px] sm:h-[52px] lg:h-[68px] block"
        preserveAspectRatio="none"
      >
        <path
          d="M0 44C260 4 540 2 820 34C1060 62 1270 58 1440 22V84H0V44Z"
          fill={accentColor}
          fillOpacity="0.22"
        />
        <path
          d="M0 58C310 18 650 18 980 48C1170 65 1330 62 1440 42V84H0V58Z"
          fill={fillBottom}
        />
      </svg>
    </div>
  );
}
