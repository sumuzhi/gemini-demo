export interface AnimationConfig {
  backgroundColor: string;
  eggColor: string;
  baseColor: string;
  animationSpeed: number; // in seconds
  bounceHeight: number; // relative multiplier 0.5 to 2
  description?: string; // description of current style
}

export const DefaultConfig: AnimationConfig = {
  backgroundColor: '#67E8F9', // cyan-300
  eggColor: '#FFFFFF',
  baseColor: '#FFFFFF',
  animationSpeed: 0.8,
  bounceHeight: 1.0,
  description: "Classic Cyan"
};