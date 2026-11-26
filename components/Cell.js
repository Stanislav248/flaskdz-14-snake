import React from 'react';
import { View, StyleSheet } from 'react-native';

// Одна клітинка, позиціонується абсолютно
export default function Cell({ x, y, size, color, round }) {
  return (
    <View
      style={[
        styles.cell,
        { left: x * size, top: y * size, width: size - 1, height: size - 1, backgroundColor: color },
        round && { borderRadius: size / 2 },
      ]}
    />
  );
}
const styles = StyleSheet.create({ cell: { position: 'absolute', borderRadius: 3 } });
