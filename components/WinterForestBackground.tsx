
import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

export default function WinterForestBackground() {
  return (
    <View
      pointerEvents="none"
      style={StyleSheet.absoluteFillObject}
    >
      {/* Qishki o'rmon rasmi */}
      <Image
        source={require('../assets/winter-forest.jpg')}
        resizeMode="cover"
        style={styles.image}
      />

      {/* Qoramtir premium qatlam */}
      <View style={styles.darkOverlay} />

      {/* Yuqori qismni qoraytirish */}
      <View style={styles.topShade} />

      {/* Pastki qismni qoraytirish */}
      <View style={styles.bottomShade} />

      {/* Sovuq ko'kimtir atmosfera */}
      <View style={styles.blueAtmosphere} />
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
    opacity: 0.65,
  },

  darkOverlay: {
    ...StyleSheet.absoluteFillObject,
   backgroundColor: 'rgba(3, 6, 12, 0.42)',
  },

  topShade: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '35%',
    backgroundColor: 'rgba(0, 0, 0, 0.28)',
  },

  bottomShade: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '35%',
    backgroundColor: 'rgba(0, 0, 0, 0.48)',
  },

  blueAtmosphere: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(8, 20, 35, 0.12)',
  },
});
