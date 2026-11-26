import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

function Btn({ label, onPress, theme, wide }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.btn, wide && styles.wide, { backgroundColor: theme.accent, opacity: pressed ? 0.6 : 1 }]}
    >
      <Text style={styles.btnText}>{label}</Text>
    </Pressable>
  );
}

// Хрестовина зі стрілок + кнопки пауза/рестарт
export default function Controls({ onDirection, onPause, onRestart, paused, theme }) {
  return (
    <View style={styles.wrap}>
      <View style={styles.row}><Btn label="▲" theme={theme} onPress={() => onDirection('up')} /></View>
      <View style={styles.row}>
        <Btn label="◀" theme={theme} onPress={() => onDirection('left')} />
        <View style={styles.gap} />
        <Btn label="▶" theme={theme} onPress={() => onDirection('right')} />
      </View>
      <View style={styles.row}><Btn label="▼" theme={theme} onPress={() => onDirection('down')} /></View>
      <View style={[styles.row, { marginTop: 12 }]}>
        <Btn wide label={paused ? 'Продовжити' : 'Пауза'} theme={theme} onPress={onPause} />
        <Btn wide label="Почати спочатку" theme={theme} onPress={onRestart} />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  wrap: { alignItems: 'center', marginTop: 12 },
  row: { flexDirection: 'row', justifyContent: 'center', marginVertical: 3 },
  gap: { width: 56 },
  btn: { width: 56, height: 48, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginHorizontal: 4 },
  wide: { width: 150 },
  btnText: { color: '#fff', fontSize: 18, fontWeight: '600' },
});
