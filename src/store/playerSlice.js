import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  name: '',
  age: null,
  avatar: '',
  totalScore: 0,
  secondName: '',
  secondAge: null,
  secondAvatar: '',
  secondTotalScore: 0,
  activePlayer: 'first'
};

const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    setPlayer(state, action) {
      const {
        name,
        age,
        avatar,
        secondName = '',
        secondAge = null,
        secondAvatar = ''
      } = action.payload;
      state.name = name;
      state.age = age;
      state.avatar = avatar;
      state.secondName = secondName;
      state.secondAge = secondAge;
      state.secondAvatar = secondAvatar || '';
      if (!state.secondName) {
        state.secondTotalScore = 0;
        state.activePlayer = 'first';
      }
    },
    addToTotalScore(state, action) {
      const value = action.payload || 0;
      if (state.activePlayer === 'first') {
        state.totalScore += value;
      } else {
        state.secondTotalScore += value;
      }
    },
    setActivePlayer(state, action) {
      const mode = action.payload;
      if (mode === 'first' || mode === 'second') {
        state.activePlayer = mode;
      }
    },
    resetPlayer() {
      return initialState;
    }
  }
});

export const { setPlayer, addToTotalScore, resetPlayer, setActivePlayer } = playerSlice.actions;
export const playerReducer = playerSlice.reducer;

