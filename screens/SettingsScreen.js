import React from 'react';
import { View, Text, Switch, TextInput, Pressable, StyleSheet } from 'react-native';
import { useApp } from '../context/AppContext';
import { getTheme } from '../utils/theme';

const LEVELS = [
  { key: 'easy', label: 'Легко' },
  { key: 'medium', label: 'Середньо' },
  { key: 'hard', label: 'Складно' },
];

export default function SettingsScreen() {
  const { settings, updateSettings } = useApp();
  const theme = getTheme(settings.dark);

  return (
    <View style={[styles.screen, { backgroundColor: theme.bg }]}>
      <Text style={[styles.label, { color: theme.text }]}>Складність</Text>
      <View style={styles.levels}>
        {LEVELS.map((l) => {
          const active = settings.difficulty === l.key;
          return (
            <Pressable
              key={l.key}
              onPress={() => updateSettings({ difficulty: l.key })}
              style={[styles.level, { borderColor: theme.accent, backgroundColor: active ? theme.accent : 'transparent' }]}
            >
              <Text style={{ color: active ? '#fff' : theme.text, fontWeight: '600' }}>{l.label}</Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.switchRow}>
        <Text style={[styles.label, { color: theme.text, marginTop: 0 }]}>Темна тема</Text>
        <Switch value={settings.dark} onValueChange={(dark) => updateSettings({ dark })} />
      </View>

      <Text style={[styles.label, { color: theme.text }]}>Ім'я гравця</Text>
      <TextInput
        value={settings.name}
        onChangeText={(name) => updateSettings({ name })}
        maxLength={20}
        placeholder="Введіть ім'я"
        placeholderTextColor="#888"
        style={[styles.input, { color: theme.text, backgroundColor: theme.card, borderColor: theme.border }]}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  screen: { flex: 1, padding: 20 },
  label: { fontSize: 16, fontWeight: '700', marginTop: 20, marginBottom: 8 },
  levels: { flexDirection: 'row', gap: 8 },
  level: { flex: 1, borderWidth: 2, borderRadius: 10, paddingVertical: 10, alignItems: 'center' },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 24 },
  input: { borderWidth: 1, borderRadius: 10, padding: 12, fontSize: 16 },
});
