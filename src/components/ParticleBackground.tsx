import React, { useEffect, useRef } from 'react';
import { View, Animated, Easing, AccessibilityInfo } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  color: string;
}

export const ParticleBackground: React.FC = () => {
  const floatAnim = useRef(new Animated.Value(0)).current;
  const [reduceMotion, setReduceMotion] = React.useState(false);

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then((enabled) => {
      setReduceMotion(enabled);
    });

    const listener = AccessibilityInfo.addEventListener('reduceMotionChanged', (enabled) => {
      setReduceMotion(enabled);
    });

    if (!reduceMotion) {
      Animated.loop(
        Animated.timing(floatAnim, {
          toValue: 1,
          duration: 8000,
          easing: Easing.linear,
          useNativeDriver: true,
        })
      ).start();
    }

    return () => listener.remove();
  }, [reduceMotion]);

  // Static 12 particle positions
  const particles: Particle[] = [
    { id: 1, x: 40, y: 80, size: 3, opacity: 0.6, color: '#38bdf8' },
    { id: 2, x: 120, y: 220, size: 2.5, opacity: 0.4, color: '#10b981' },
    { id: 3, x: 280, y: 140, size: 4, opacity: 0.5, color: '#6366f1' },
    { id: 4, x: 320, y: 380, size: 3, opacity: 0.7, color: '#38bdf8' },
    { id: 5, x: 80, y: 480, size: 2, opacity: 0.5, color: '#f43f5e' },
    { id: 6, x: 220, y: 560, size: 3.5, opacity: 0.6, color: '#fbbf24' },
    { id: 7, x: 310, y: 680, size: 2, opacity: 0.4, color: '#38bdf8' },
    { id: 8, x: 50, y: 720, size: 4, opacity: 0.5, color: '#10b981' },
  ];

  const translateY = floatAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -30],
  });

  return (
    <View className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      <Animated.View style={{ transform: [{ translateY }] }} className="w-full h-full">
        <Svg width="100%" height="100%">
          {particles.map((p) => (
            <Circle
              key={p.id}
              cx={p.x}
              cy={p.y}
              r={p.size}
              fill={p.color}
              opacity={p.opacity}
            />
          ))}
        </Svg>
      </Animated.View>
    </View>
  );
};
