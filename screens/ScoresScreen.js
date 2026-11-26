import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useApp } from '../context/AppContext';
import { getTheme } from '../utils/theme';

export default function ScoresScreen() {
  const { scores, settings } = useApp();
  const theme = getTheme(settings.dark);

  return (
    <View style={[styles.screen, { backgroundColor: theme.bg }]}>
      <FlatList
        data={scores}
        keyExtractor={(_, i) => String(i)}
        ListEmptyComponent={<Text style={[styles.empty, { color: theme.text }]}>Поки що порожньо</Text>}
        renderItem={({ item, index }) => (
          <View style={[styles.row, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.place, { color: theme.accent }]}>{index + 1}</Text>
            <View style={{ flex: 1 }}>
              <Text style={[styles.name, { color: theme.text }]}>{item.name}</Text>
              <Text style={{ color: theme.text, opacity: 0.6 }}>{item.date}</Text>
            </View>
            <Text style={[styles.score, { color: theme.text }]}>{item.score}</Text>
          </View>
        )}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16 },
  empty: { textAlign: 'center', marginTop: 40, fontSize: 16 },
  row: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 10, borderWidth: 1, marginBottom: 8 },
  place: { fontSize: 22, fontWeight: '800', width: 36 },
  name: { fontSize: 16, fontWeight: '600' },
  score: { fontSize: 20, fontWeight: '800' },
});
