import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, Easing, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { triggerHaptic } from '../core/utils/haptics';

interface AiOrbProps {
  statusText?: string;
  onPress?: () => void;
}

export const AiOrb: React.FC<AiOrbProps> = ({
  statusText = 'AI ENGINE ONLINE',
  onPress,
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(scaleAnim, {
            toValue: 1.15,
            duration: 1800,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(opacityAnim, {
            toValue: 0.8,
            duration: 1800,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ]),
        Animated.parallel([
          Animated.timing(scaleAnim, {
            toValue: 1,
            duration: 1800,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(opacityAnim, {
            toValue: 0.4,
            duration: 1800,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ]),
      ])
    );

    pulseLoop.start();
    return () => pulseLoop.stop();
  }, []);

  const handlePress = () => {
    triggerHaptic('medium');
    if (onPress) onPress();
  };

  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.85} className="items-center my-2">
      <View className="items-center justify-center">
        {/* Outer Pulsing Glow Halo */}
        <Animated.View
          style={{
            transform: [{ scale: scaleAnim }],
            opacity: opacityAnim,
            position: 'absolute',
            width: 90,
            height: 90,
            borderRadius: 45,
          }}
        >
          <LinearGradient
            colors={['#0ea5e9', '#6366f1', '#ec4899']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ width: '100%', height: '100%', borderRadius: 45 }}
          />
        </Animated.View>

        {/* Inner Glowing Core */}
        <View className="w-16 h-16 rounded-full items-center justify-center border border-cyan-400/40 shadow-lg shadow-sky-500/50">
          <LinearGradient
            colors={['#38bdf8', '#4f46e5', '#0284c7']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ width: '100%', height: '100%', borderRadius: 32, alignItems: 'center', justifyContent: 'center' }}
          >
            <View className="w-6 h-6 rounded-full bg-cyan-200/30 items-center justify-center border border-white/60">
              <View className="w-2.5 h-2.5 rounded-full bg-white shadow-sm shadow-white" />
            </View>
          </LinearGradient>
        </View>
      </View>

      <View className="mt-2.5 flex-row items-center bg-slate-900/80 px-3 py-1 rounded-full border border-cyan-500/30">
        <View className="w-1.5 h-1.5 rounded-full bg-cyan-400 mr-2" />
        <Text className="text-[10px] font-extrabold tracking-widest text-cyan-300 uppercase">
          {statusText}
        </Text>
      </View>
    </TouchableOpacity>
  );
};
