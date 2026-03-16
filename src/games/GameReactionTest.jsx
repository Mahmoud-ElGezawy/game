import { useState, useEffect } from 'react';
import { Box, Typography, Button, Stack, Chip } from '@mui/material';
import GameLayout from '../components/GameLayout.jsx';
import { useDispatch } from 'react-redux';
import { startGame, setScore } from '../store/gameSlice.js';
import { playSound } from '../utils/sounds.js';

function GameReactionTest({ game, onFinish }) {
  const dispatch = useDispatch();
  const [isStarted, setIsStarted] = useState(false);
  const [canClick, setCanClick] = useState(false);
  const [message, setMessage] = useState('اضغط عندما يتحول الزر إلى أخضر');
  const [score, setScoreLocal] = useState(0);
  const [timeoutId, setTimeoutId] = useState(null);

  const handleStart = () => {
    dispatch(startGame({ gameId: game.id, duration: 20 }));
    setIsStarted(true);
    setScoreLocal(0);
    dispatch(setScore(0));
    setMessage('انتظر حتى يتحول الزر إلى أخضر...');
    const t = setTimeout(() => {
      setCanClick(true);
      setMessage('اضغط الآن بسرعة!');
    }, Math.random() * 3000 + 1000);
    setTimeoutId(t);
  };

  useEffect(() => {
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [timeoutId]);

  const handleClick = () => {
    if (!isStarted) return;
    if (!canClick) {
      onFinish({
        status: 'lose',
        finalScore: score,
        details: 'ضغطت مبكرًا جدًا.'
      });
      return;
    }
    playSound('clapping');
    const s = 10;
    setScoreLocal(s);
    dispatch(setScore(s));
    onFinish({
      status: 'win',
      finalScore: s,
      details: 'سرعة استجابة ممتازة!'
    });
  };

  return (
    <GameLayout
      title={game.name}
      description="اختبر سرعة استجابتك بالضغط على الزر فقط عندما يتحول إلى اللون الأخضر."
      onStart={handleStart}
      onEnd={() =>
        onFinish({
          status: score > 0 ? 'win' : 'lose',
          finalScore: score,
          details: 'انتهى الوقت! هذه نتيجتك في سرعة الاستجابة.'
        })
      }
      isStarted={isStarted}
    >
      <Stack spacing={2} alignItems="center">
        <Chip label={`النقاط: ${score}`} color="primary" />
        <Typography>{message}</Typography>
        <Box>
          <Button
            variant="contained"
            color={canClick ? 'success' : 'error'}
            onClick={handleClick}
            sx={{ px: 6, py: 2, fontSize: '1.2rem' }}
          >
            اضغط هنا
          </Button>
        </Box>
      </Stack>
    </GameLayout>
  );
}

export default GameReactionTest;

