import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
  currentGameId: null,
  currentGameResult: null,
  score: 0,
  timer: 0,
  isRunning: false,
  gameResults: [],
  dailyChallengeDate: null,
  leaderboard: []
};

const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    startGame(state, action) {
      const { gameId, duration } = action.payload;
      state.currentGameId = gameId;
      state.score = 0;
      state.timer = duration;
      state.isRunning = true;
      state.currentGameResult = null;
    },
    tick(state) {
      if (state.isRunning && state.timer > 0) {
        state.timer -= 1;
      }
      if (state.timer === 0) {
        state.isRunning = false;
      }
    },
    setScore(state, action) {
      state.score = action.payload;
    },
    endGame(state, action) {
      const { status, details } = action.payload;
      state.isRunning = false;
      state.currentGameResult = { status, details };
      state.gameResults.push({
        id: nanoid(),
        gameId: state.currentGameId,
        score: state.score,
        status,
        details,
        createdAt: new Date().toISOString()
      });
      state.currentGameId = null;
      state.timer = 0;
    },
    setDailyChallengeDate(state, action) {
      state.dailyChallengeDate = action.payload;
    },
    updateLeaderboard(state, action) {
      const entry = action.payload;
      state.leaderboard.push(entry);
      state.leaderboard.sort((a, b) => b.score - a.score);
      state.leaderboard = state.leaderboard.slice(0, 10);
    },
    resetGameState() {
      return initialState;
    }
  }
});

export const {
  startGame,
  tick,
  setScore,
  endGame,
  setDailyChallengeDate,
  updateLeaderboard,
  resetGameState
} = gameSlice.actions;

export const gameReducer = gameSlice.reducer;

