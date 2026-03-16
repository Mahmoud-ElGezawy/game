import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { tick } from '../store/gameSlice.js';

export const useTimer = () => {
  const dispatch = useDispatch();
  const timer = useSelector((state) => state.game.timer);
  const isRunning = useSelector((state) => state.game.isRunning);

  useEffect(() => {
    if (!isRunning || timer <= 0) return;
    const id = setInterval(() => {
      dispatch(tick());
    }, 1000);
    return () => clearInterval(id);
  }, [dispatch, isRunning, timer]);

  return { timer, isRunning };
};

