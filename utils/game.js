// Чиста ігрова логіка: без React, лише функції.
export const GRID = 15;
export const DIRECTIONS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};
export const BASE_SPEED = { easy: 300, medium: 200, hard: 120 }; // мс на крок
export const MIN_SPEED = 60;
export const SPEED_STEP = 8; // на скільки мс швидшає після їжі

export const isOpposite = (a, b) => a.x + b.x === 0 && a.y + b.y === 0;
const same = (a, b) => a.x === b.x && a.y === b.y;

// Їжа з'являється лише у вільній клітинці
export function randomFood(snake) {
  const free = [];
  for (let y = 0; y < GRID; y++)
    for (let x = 0; x < GRID; x++)
      if (!snake.some((s) => s.x === x && s.y === y)) free.push({ x, y });
  return free.length ? free[Math.floor(Math.random() * free.length)] : null;
}

// Нова гра: змійка довжини 3 (голова першою), рухається вправо
export function createGame(difficulty) {
  const y = Math.floor(GRID / 2);
  const snake = [{ x: 8, y }, { x: 7, y }, { x: 6, y }];
  return { snake, food: randomFood(snake), score: 0, speed: BASE_SPEED[difficulty] };
}

// Один крок гри. Повертає новий стан або null, якщо програш.
export function step(game, dir) {
  const { snake, food, score, speed } = game;
  const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
  const ate = food && same(head, food);
  // Хвіст звільняється під час руху, якщо змійка не їсть
  const body = ate ? snake : snake.slice(0, -1);

  const hitWall = head.x < 0 || head.y < 0 || head.x >= GRID || head.y >= GRID;
  if (hitWall || body.some((s) => same(s, head))) return null;

  const newSnake = [head, ...body];
  return {
    snake: newSnake,
    food: ate ? randomFood(newSnake) : food,
    score: ate ? score + 10 : score,
    speed: ate ? Math.max(MIN_SPEED, speed - SPEED_STEP) : speed,
  };
}
