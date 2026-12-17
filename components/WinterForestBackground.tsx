
import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Dimensions,
  Image,
  StyleSheet,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

const SNOW_COUNT = 45;

// Qor zarralari uchun oldindan belgilangan joylashuvlar
const snowParticles = Array.from({ length: SNOW_COUNT }, (_, i) => ({
  id: i,
  left: (i * 37.7) % 100,
  size: 1.5 + ((i * 13) % 4),
  duration: 7000 + ((i * 791) % 9000),
  delay: (i * 317) % 6000,
  opacity: 0.25 + ((i * 17) % 70) / 100,
}));

export default function WinterForestBackground() {
  const forestMove = useRef(new Animated.Value(0)).current;
  const forestBackMove = useRef(new Animated.Value(0)).current;
  const fogMove = useRef(new Animated.Value(0)).current;

  const snowAnimations = useRef(
    snowParticles.map(() => new Animated.Value(0))
  ).current;

  useEffect(() => {
    // Asosiy o'rmonning sekin harakati
    const forestAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(forestMove, {
          toValue: 1,
          duration: 18000,
          useNativeDriver: true,
        }),
        Animated.timing(forestMove, {
          toValue: 0,
          duration: 18000,
          useNativeDriver: true,
        }),
      ])
    );

    // Orqa qatlam qarama-qarshi yo'nalishda harakatlanadi
    const backAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(forestBackMove, {
          toValue: 1,
          duration: 26000,
          useNativeDriver: true,
        }),
        Animated.timing(forestBackMove, {
          toValue: 0,
          duration: 26000,
          useNativeDriver: true,
        }),
      ])
    );

    // Tuman harakati
    const fogAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(fogMove, {
          toValue: 1,
          duration: 14000,
          useNativeDriver: true,
        }),
        Animated.timing(fogMove, {
          toValue: 0,
          duration: 14000,
          useNativeDriver: true,
        }),
      ])
    );

    forestAnimation.start();
    backAnimation.start();
    fogAnimation.start();

    // Har bir qor zarrasi alohida tezlikda yog'adi
    const snowLoops = snowAnimations.map((value, index) => {
      const particle = snowParticles[index];

      return Animated.loop(
        Animated.sequence([
          Animated.delay(particle.delay),
          Animated.timing(value, {
            toValue: 1,
            duration: particle.duration,
            useNativeDriver: true,
          }),
          Animated.timing(value, {
            toValue: 0,
            duration: 0,
            useNativeDriver: true,
          }),
        ])
      );
    });

    snowLoops.forEach(animation => animation.start());

    return () => {
      forestAnimation.stop();
      backAnimation.stop();
      fogAnimation.stop();
      snowLoops.forEach(animation => animation.stop());
    };
  }, []);

  const forestTranslate = forestMove.interpolate({
    inputRange: [0, 1],
    outputRange: [-18, 18],
  });

  const backTranslate = forestBackMove.interpolate({
    inputRange: [0, 1],
    outputRange: [20, -20],
  });

  const fogTranslate = fogMove.interpolate({
    inputRange: [0, 1],
    outputRange: [-width * 0.12, width * 0.12],
  });

  return (
    <View pointerEvents="none" style={styles.container}>
      {/* Asosiy o'rmon */}
      <Animated.View
        style={[
          styles.forestLayer,
          {
            transform: [
              { translateX: forestTranslate },
              { scale: 1.12 },
            ],
          },
        ]}
      >
        <Image
          source={require('../assets/winter-forest.jpg')}
          resizeMode="cover"
          style={styles.forestImage}
        />
      </Animated.View>

      {/* Orqa parallax qatlam */}
      <Animated.View
        style={[
          styles.backLayer,
          {
            transform: [
              { translateX: backTranslate },
              { scale: 1.18 },
            ],
          },
        ]}
      >
        <Image
          source={require('../assets/winter-forest.jpg')}
          resizeMode="cover"
          style={styles.forestImage}
        />
      </Animated.View>

      {/* Qoramtir premium qatlam */}
      <LinearGradient
        colors={[
          'rgba(2,7,15,0.42)',
          'rgba(3,8,16,0.12)',
          'rgba(0,0,0,0.70)',
        ]}
        locations={[0, 0.45, 1]}
        style={styles.darkOverlay}
      />

      {/* Harakatlanuvchi tuman */}
      <Animated.View
        style={[
          styles.fog,
          {
            transform: [{ translateX: fogTranslate }],
          },
        ]}
      >
        <LinearGradient
          colors={[
            'transparent',
            'rgba(210,225,240,0.10)',
            'rgba(210,225,240,0.02)',
            'transparent',
          ]}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      {/* Yulduzsimon mayda qorlar */}
      {snowParticles.map((particle, index) => {
        const translateY = snowAnimations[index].interpolate({
          inputRange: [0, 1],
          outputRange: [-35, height + 50],
        });

        const translateX = snowAnimations[index].interpolate({
          inputRange: [0, 0.5, 1],
          outputRange: [-12, 12, -8],
        });

        return (
          <Animated.View
            key={particle.id}
            style={[
              styles.snow,
              {
                left: `${particle.left}%`,
                width: particle.size,
                height: particle.size,
                opacity: particle.opacity,
                transform: [
                  { translateY },
                  { translateX },
                ],
              },
            ]}
          />
        );
      })}

      {/* Pastki qorli tuman */}
      <LinearGradient
        colors={[
          'transparent',
          'rgba(190,210,230,0.04)',
          'rgba(220,230,240,0.16)',
          'rgba(235,240,245,0.25)',
        ]}
        locations={[0, 0.35, 0.75, 1]}
        style={styles.bottomSnow}
      />

      {/* Chekkalardagi qoramtir cinematic effekt */}
      <LinearGradient
        colors={[
          'rgba(0,0,0,0.25)',
          'transparent',
          'transparent',
          'rgba(0,0,0,0.38)',
        ]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.vignette}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
    backgroundColor: '#05080D',
  },

 
forestLayer: {
  position: 'absolute',
  width: '120%',
  height: '120%',
  left: '-10%',
  top: '-10%',
},

backLayer: {
  position: 'absolute',
  width: '125%',
  height: '120%',
  left: '-12.5%',
  top: '-10%',
  opacity: 0.35,
},

forestImage: {
  width: '100%',
  height: '100%',
},


 
darkOverlay: {
  ...StyleSheet.absoluteFillObject,
  opacity: 0.65,
},


  fog: {
    position: 'absolute',
    width: '130%',
    height: '55%',
    left: '-15%',
    top: '35%',
    opacity: 0.8,
  },

  snow: {
    position: 'absolute',
    top: 0,
    borderRadius: 50,
    backgroundColor: '#FFFFFF',
    shadowColor: '#DCEEFF',
    shadowOpacity: 0.9,
    shadowRadius: 5,
    elevation: 3,
  },

  bottomSnow: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '28%',
  },

  vignette: {
    ...StyleSheet.absoluteFillObject,
  },
});
