import { useState } from 'react';
import { Box, Typography, TextField, Button, Stack, Chip } from '@mui/material';
import GameLayout from '../components/GameLayout.jsx';
import { useDispatch } from 'react-redux';
import { startGame, setScore } from '../store/gameSlice.js';
import { playSound } from '../utils/sounds.js';

const WORDS = ['مدرسة', 'حاسوب', 'كتاب', 'كرة', 'بحر'];

const scramble = (word) =>
  word
    .split('')
    .sort(() => Math.random() - 0.5)
    .join('');

const randomWord = () => {
  const w = WORDS[Math.floor(Math.random() * WORDS.length)];
  return { original: w, mixed: scramble(w) };
};

function GameWordScramble({ game, onFinish }) {
  const dispatch = useDispatch();
  const [isStarted, setIsStarted] = useState(false);
  const [current, setCurrent] = useState(randomWord());
  const [input, setInput] = useState('');
  const [score, setScoreLocal] = useState(0);

  const handleStart = () => {
    dispatch(startGame({ gameId: game.id, duration: 60 }));
    setIsStarted(true);
    setCurrent(randomWord());
    setInput('');
    setScoreLocal(0);
    dispatch(setScore(0));
  };

  const handleAnswer = (e) => {
    e.preventDefault();
    if (!isStarted) return;
    if (input.trim() === current.original) {
      playSound('clapping');
      const next = score + 5;
      setScoreLocal(next);
      dispatch(setScore(next));
      if (next >= 15) {
        onFinish({
          status: 'win',
          finalScore: next,
          details: 'رائع! استطعت ترتيب الكلمات بسرعة.'
        });
      } else {
        setCurrent(randomWord());
        setInput('');
      }
    } else {
      onFinish({
        status: 'lose',
        finalScore: score,
        details: 'الكلمة غير صحيحة، حاول لعبة كلمات أخرى.'
      });
    }
  };

  return (
    <GameLayout
      title={game.name}
      description="أعد ترتيب حروف الكلمة العربية لتصبح كلمة صحيحة."
      onStart={handleStart}
      onEnd={() =>
        onFinish({
          status: score >= 10 ? 'win' : 'lose',
          finalScore: score,
          details: 'انتهى الوقت! هذا مجموع نقاطك في الكلمات.'
        })
      }
      isStarted={isStarted}
    >
      <Box component="form" onSubmit={handleAnswer}>
        <Stack spacing={2}>
          <Chip label={`النقاط: ${score}`} color="primary" />
          <Typography variant="h5" sx={{ letterSpacing: 2 }}>
            {current.mixed}
          </Typography>
          <TextField
            label="اكتب الكلمة الصحيحة"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            fullWidth
            disabled={!isStarted}
          />
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={!isStarted || !input}
          >
            تأكيد
          </Button>
        </Stack>
      </Box>
    </GameLayout>
  );
}

export default GameWordScramble;

