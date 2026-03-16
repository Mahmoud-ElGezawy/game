import { useState } from 'react';
import { Box, Typography, TextField, Button, Stack, Chip } from '@mui/material';
import GameLayout from '../components/GameLayout.jsx';
import { useDispatch } from 'react-redux';
import { startGame, setScore } from '../store/gameSlice.js';
import { playSound } from '../utils/sounds.js';

const WORDS = [
  { clue: 'عاصمة مصر', answer: 'القاهرة' },
  { clue: 'كوكب نعيش عليه', answer: 'الأرض' },
  { clue: 'لغة القرآن', answer: 'العربية' }
];

const randomWord = () => WORDS[Math.floor(Math.random() * WORDS.length)];

function GameWordPuzzle({ game, onFinish }) {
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
    const correct = input.trim() === current.answer;
    if (correct) {
      playSound('clapping');
      const next = score + 5;
      setScoreLocal(next);
      dispatch(setScore(next));
      setCurrent(randomWord());
      setInput('');
    } else {
      onFinish({
        status: 'lose',
        finalScore: score,
        details: 'إجابة خاطئة، حاول لعبة أخرى من الألغاز.'
      });
    }
  };

  const handleEnd = () => {
    const passed = score >= 10;
    onFinish({
      status: passed ? 'win' : 'lose',
      finalScore: score,
      details: passed ? 'أحسنت في حل الألغاز!' : 'حاول مرة أخرى لتحسين مستواك.'
    });
  };

  return (
    <GameLayout
      title={game.name}
      description="اقرأ التلميح وحاول كتابة الكلمة العربية الصحيحة."
      onStart={handleStart}
      onEnd={handleEnd}
      isStarted={isStarted}
    >
      <Box component="form" onSubmit={handleAnswer}>
        <Stack spacing={2}>
          <Chip label={`النقاط: ${score}`} color="primary" />
          <Typography variant="h6">التلميح: {current.clue}</Typography>
          <TextField
            label="اكتب الكلمة هنا"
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
            تأكيد الإجابة
          </Button>
        </Stack>
      </Box>
    </GameLayout>
  );
}

export default GameWordPuzzle;

