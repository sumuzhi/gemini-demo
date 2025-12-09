import React, { useMemo } from 'react';
import { AnimationConfig } from '../types';
import { EGG_WIDTH, EGG_HEIGHT, BASE_CURVE_WIDTH } from '../constants';

interface EggAnimationProps {
  config: AnimationConfig;
}

export const EggAnimation: React.FC<EggAnimationProps> = ({ config }) => {
  const animationStyle = useMemo(() => ({
    animationDuration: `${config.animationSpeed}s`,
    fill: config.eggColor,
  }), [config.animationSpeed, config.eggColor]);

  const baseStyle = useMemo(() => ({
     stroke: config.baseColor,
     animationDuration: `${config.animationSpeed}s`,
  }), [config.baseColor, config.animationSpeed]);

  const width = 400;
  const height = 400;

  return (
    <div className="relative flex flex-col items-center justify-center">
      <svg 
        width={width} 
        height={height} 
        viewBox={`-${width/2} -${height/2} ${width} ${height}`}
        className="overflow-visible"
        shapeRendering="geometricPrecision"
      >
        <defs>
            <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="15" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
        </defs>

        {/* The Base/Cradle - curved line */}
        {/* We use transform-box: fill-box + origin-center to make it flex correctly */}
        <path 
            d={`M -${BASE_CURVE_WIDTH/2} 55 Q 0 85 ${BASE_CURVE_WIDTH/2} 55`}
            fill="none"
            strokeWidth="8"
            strokeLinecap="round"
            style={{ 
              ...baseStyle, 
              transformBox: 'fill-box', 
              transformOrigin: 'center' 
            }}
            className="opacity-90 animate-baseFlex"
        />

        {/* The Egg */}
        {/* Important: transformBox: 'fill-box' makes origin-bottom work relative to the egg shape */}
        <g 
            className="animate-bounceCustom origin-bottom" 
            style={{ 
                animationDuration: animationStyle.animationDuration,
                transformBox: 'fill-box'
            }}
        >
            <ellipse 
                cx="0" 
                cy="0" 
                rx={EGG_WIDTH / 2} 
                ry={EGG_HEIGHT / 2} 
                style={animationStyle}
            />
            
            {/* Volume/Shine Highlight */}
            <ellipse
                cx={-EGG_WIDTH * 0.15}
                cy={-EGG_HEIGHT * 0.25}
                rx={EGG_WIDTH * 0.08}
                ry={EGG_HEIGHT * 0.12}
                fill="rgba(255,255,255,0.3)"
                transform="rotate(-15)"
            />
        </g>
      </svg>
    </div>
  );
};