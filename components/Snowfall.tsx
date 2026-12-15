
import React, { useEffect, useRef } from 'react';
import { Animated, View, useWindowDimensions } from 'react-native';

const FLAKE_COUNT = 65;

export default function Snowfall() {
  const { width, height } = useWindowDimensions();

  const flakes = useRef(
    Array.from({ length: FLAKE_COUNT }, () => ({
      x: Math.random(),
      size: 0.7 + Math.random() * 1.3,
      opacity: 0.35 + Math.random() * 0.5,
      duration: 11000 + Math.random() * 9000,
      delay: Math.random() * 18000,
      fall: new Animated.Value(-20),
      wind: new Animated.Value(0),
      rotation: new Animated.Value(0),
      drift: 25 + Math.random() * 65,
      sway: 8 + Math.random() * 22,
    }))
  ).current;

  useEffect(() => {
    const animations: Animated.CompositeAnimation[] = [];

    flakes.forEach((flake) => {
      const fall = Animated.loop(
        Animated.sequence([
          Animated.delay(flake.delay),
          Animated.timing(flake.fall, {
            toValue: height + 30,
            duration: flake.duration,
            useNativeDriver: false,
          }),
          Animated.timing(flake.fall, {
            toValue: -20,
            duration: 0,
            useNativeDriver: false,
          }),
        ])
      );

      const wind = Animated.loop(
        Animated.sequence([
          Animated.timing(flake.wind, {
            toValue: 1,
            duration: 4500 + Math.random() * 3000,
            useNativeDriver: false,
          }),
          Animated.timing(flake.wind, {
            toValue: -1,
            duration: 5000 + Math.random() * 3000,
            useNativeDriver: false,
          }),
          Animated.timing(flake.wind, {
            toValue: 0.4,
            duration: 4000,
            useNativeDriver: false,
          }),
        ])
      );

      const spin = Animated.loop(
        Animated.timing(flake.rotation, {
          toValue: 1,
          duration: 9000 + Math.random() * 7000,
          useNativeDriver: false,
        })
      );

      animations.push(fall, wind, spin);
      fall.start();
      wind.start();
      spin.start();
    });

    return () => animations.forEach((a) => a.stop());
  }, [height, flakes]);

  return (
    <View
      pointerEvents="none"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        overflow: 'hidden',
        zIndex: 1000,
      }}
    >
      {flakes.map((flake, index) => {
        const horizontal = flake.wind.interpolate({
          inputRange: [-1, 0, 1],
          outputRange: [-flake.drift, 0, flake.drift],
        });

        const sway = flake.wind.interpolate({
          inputRange: [-1, 0, 1],
          outputRange: [flake.sway, -flake.sway, flake.sway],
        });

        const rotation = flake.rotation.interpolate({
          inputRange: [0, 1],
          outputRange: ['0deg', '360deg'],
        });

        const arm = flake.size * 1.5;

        return (
          <Animated.View
            key={index}
            style={{
              position: 'absolute',
              left: flake.x * width,
              top: 0,
              width: arm * 2,
              height: arm * 2,
              opacity: flake.opacity,
              transform: [
                { translateY: flake.fall },
                { translateX: Animated.add(horizontal, sway) },
                { rotate: rotation },
              ],
            }}
          >
            {/* Olti qirrali qor kristalli */}
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <View
                key={angle}
                style={{
                  position: 'absolute',
                  left: arm,
                  top: arm - 0.35,
                  width: arm,
                  height: 0.7,
                  backgroundColor: '#FFFFFF',
                  borderRadius: 2,
                  transform: [{ rotate: `${angle}deg` }],
                }}
              >
                {/* Har bir qirradagi shoxchalar */}
                <View
                  style={{
                    position: 'absolute',
                    right: arm * 0.2,
                    top: -0.2,
                    width: arm * 0.38,
                    height: 0.6,
                    backgroundColor: '#FFFFFF',
                    transform: [{ rotate: '-40deg' }],
                  }}
                />
                <View
                  style={{
                    position: 'absolute',
                    right: arm * 0.2,
                    top: 0.2,
                    width: arm * 0.38,
                    height: 0.6,
                    backgroundColor: '#FFFFFF',
                    transform: [{ rotate: '40deg' }],
                  }}
                />
              </View>
            ))}
          </Animated.View>
        );
      })}
    </View>
  );
}
