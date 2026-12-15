
import React, { useEffect, useRef } from 'react';
import { Animated, View } from 'react-native';
import Svg, {
  Path,
  Circle,
  Defs,
  LinearGradient,
  Stop,
} from 'react-native-svg';

const particles = Array.from({ length: 110 }, (_, i) => ({
  x: Math.random() * 1000,
  y: 5 + Math.random() * 28,
  size: 0.5 + Math.random() * 1.8,
  opacity: 0.3 + Math.random() * 0.6,
}));

export default function FrostBottom() {
  const growth = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.timing(growth, {
      toValue: 1,
      duration: 120000,
      useNativeDriver: false,
    });

    animation.start();

    return () => animation.stop();
  }, [growth]);

  const pileHeight = growth.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 25],
  });

  const pileOpacity = growth.interpolate({
    inputRange: [0, 0.03, 0.15, 1],
    outputRange: [0, 0.5, 0.85, 1],
  });

  return (
    <View
      pointerEvents="none"
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 28,
        overflow: 'hidden',
        zIndex: 999,
      }}
    >
      <Animated.View
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: pileHeight,
          opacity: pileOpacity,
        }}
      >
        <Svg
          width="100%"
          height="100%"
          viewBox="0 0 1000 30"
          preserveAspectRatio="none"
        >
          <Defs>
            <LinearGradient
              id="snowPile"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <Stop offset="0" stopColor="#FFFFFF" />
              <Stop offset="0.35" stopColor="#F4FAFF" />
              <Stop offset="0.75" stopColor="#DCEAF5" />
              <Stop offset="1" stopColor="#B5CFDF" />
            </LinearGradient>
          </Defs>

          {/* Asosiy notekis qor uyumi */}
          <Path
            d="
              M0 18
              Q25 12 48 17
              Q75 22 100 13
              Q130 5 155 15
              Q185 23 215 14
              Q245 5 270 14
              Q300 22 330 16
              Q360 8 390 15
              Q420 22 450 12
              Q480 5 510 15
              Q540 23 570 14
              Q600 7 630 15
              Q660 22 690 13
              Q720 5 750 15
              Q780 23 810 14
              Q840 7 870 15
              Q900 23 930 14
              Q965 7 1000 16
              L1000 30 L0 30 Z
            "
            fill="url(#snowPile)"
          />

          {/* Qor yuzasidagi yumshoq qatlamlar */}
          <Path
            d="
              M0 21 Q50 14 100 19
              Q150 24 200 17
              Q250 12 300 19
              Q350 24 400 18
              Q450 12 500 19
              Q550 24 600 18
              Q650 12 700 19
              Q750 24 800 17
              Q850 12 900 19
              Q950 23 1000 17
            "
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2"
            opacity="0.85"
          />

          {/* Mayda muz kristallari */}
          {particles.map((p, i) => (
            <Circle
              key={i}
              cx={p.x}
              cy={p.y}
              r={p.size}
              fill="#FFFFFF"
              opacity={p.opacity}
            />
          ))}
        </Svg>
      </Animated.View>
    </View>
  );
}
