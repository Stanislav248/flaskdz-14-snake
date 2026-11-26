import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Cell from './Cell';
import { GRID } from '../utils/game';

// Розмір поля вираховується через Dimensions і ділиться на GRID без залишку
const width = Dimensions.get('window').width;
export const CELL = Math.floor(Math.min(width - 24, 420) / GRID);
const SIZE = CELL * GRID;

export default function Board({ snake, food, theme }) {
  return (
    <View style={[styles.board, { width: SIZE, height: SIZE, backgroundColor: theme.field }]}>
      {food && <Cell x={food.x} y={food.y} size={CELL} color={theme.food} round />}
      {snake.map((s, i) => (
        <Cell key={`${s.x}-${s.y}`} x={s.x} y={s.y} size={CELL} color={i === 0 ? theme.head : theme.snake} />
      ))}
    </View>
  );
}
const styles = StyleSheet.create({ board: { borderRadius: 6, overflow: 'hidden' } });
