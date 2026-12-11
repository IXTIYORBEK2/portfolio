
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function LiquidMercury() {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#FFFFFF', '#AEB8C2', '#333B44', '#E9EDF2']}
        style={styles.blob}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 320,
    height: 320,
    alignItems: 'center',
    justifyContent: 'center',
  },
  blob: {
    width: 190,
    height: 220,
    borderRadius: 100,
    transform: [{ rotate: '-30deg' }],
  },
});
