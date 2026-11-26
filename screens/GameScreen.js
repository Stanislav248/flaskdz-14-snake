import React, { useCallback, useEffect, useRef, useState } from 'react';
import { View, Text, Alert, StyleSheet } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import Board from '../components/Board';
import Controls from '../components/Controls';
import { useApp } from '../context/AppContext';
import { getTheme } from '../utils/theme';
import { createGame, step, isOpposite, DIRECTIONS } from '../utils/game';

export default function GameScreen() {
  const { settings, scores, addScore } = useApp();
  const theme = getTheme(settings.dark);
  const isFocused = useIsFocused(); // на іншій вкладці гра стоїть на паузі

  const [game, setGame] = useState(() => createGame(settings.difficulty));
  const [paused, setPaused] = useState(false);
  const [over, setOver] = useState(false);

  // Refs, щоб tick завжди бачив актуальний стан
  const gameRef = useRef(game);
  const dirRef = useRef(DIRECTIONS.right);     // напрямок останнього кроку
  const nextDirRef = useRef(DIRECTIONS.right); // напрямок, обраний гравцем

  const reset = useCallback((difficulty) => {
    const fresh = createGame(difficulty);
    gameRef.current = fresh;
    dirRef.current = DIRECTIONS.right;
    nextDirRef.current = DIRECTIONS.right;
    setGame(fresh);
    setPaused(false);
    setOver(false);
  }, []);

  // Зміна складності в налаштуваннях перезапускає гру
  useEffect(() => {
    reset(settings.difficulty);
  }, [settings.difficulty, reset]);

  const tick = useCallback(() => {
    dirRef.current = nextDirRef.current;
    const next = step(gameRef.current, dirRef.current);
    if (!next) {
      const finalScore = gameRef.current.score;
      setOver(true);
      addScore({ name: settings.name || 'Гравець', score: finalScore, date: new Date().toLocaleDateString('uk-UA') });
      Alert.alert('Гру завершено', `Ваш рахунок: ${finalScore}`, [
        { text: 'Грати знову', onPress: () => reset(settings.difficulty) },
      ]);
      return;
    }
    gameRef.current = next;
    setGame(next);
  }, [addScore, reset, settings.name, settings.difficulty]);

  // Автоматичний рух; інтервал очищається при паузі, програші та зміні швидкості
  useEffect(() => {
    if (paused || over || !isFocused) return;
    const id = setInterval(tick, game.speed);
    return () => clearInterval(id);
  }, [paused, over, isFocused, game.speed, tick]);

  const handleDirection = (name) => {
    const dir = DIRECTIONS[name];
    if (!isOpposite(dir, dirRef.current)) nextDirRef.current = dir; // розворот на 180° заборонено
  };

  const best = Math.max(scores[0]?.score ?? 0, game.score);

  return (
    <View style={[styles.screen, { backgroundColor: theme.bg }]}>
      <View style={styles.header}>
        <Text style={[styles.stat, { color: theme.text }]}>Рахунок: {game.score}</Text>
        <Text style={[styles.stat, { color: theme.text }]}>Рекорд: {best}</Text>
      </View>
      <Board snake={game.snake} food={game.food} theme={theme} />
      <Controls
        theme={theme}
        paused={paused}
        onDirection={handleDirection}
        onPause={() => !over && setPaused((p) => !p)}
        onRestart={() => reset(settings.difficulty)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', paddingTop: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', width: '90%', marginBottom: 10 },
  stat: { fontSize: 18, fontWeight: '700' },
});
