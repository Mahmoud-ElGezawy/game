import { configureStore } from '@reduxjs/toolkit';
import { playerReducer } from './playerSlice.js';
import { gameReducer } from './gameSlice.js';

const PERSIST_KEY = 'ajmg-root';

const loadState = () => {
  try {
    const serialized = localStorage.getItem(PERSIST_KEY);
    if (!serialized) return undefined;
    return JSON.parse(serialized);
  } catch {
    return undefined;
  }
};

const saveState = (state) => {
  try {
    const toPersist = {
      player: state.player,
      game: {
        ...state.game,
        timer: 0
      }
    };
    localStorage.setItem(PERSIST_KEY, JSON.stringify(toPersist));
  } catch {
    // ignore
  }
};

export const store = configureStore({
  reducer: {
    player: playerReducer,
    game: gameReducer
  },
  preloadedState: loadState()
});

store.subscribe(() => {
  saveState(store.getState());
});

