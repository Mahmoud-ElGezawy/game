import { useState } from 'react';
import { Box, Typography, Button, Stack, Chip } from '@mui/material';
import GameLayout from '../components/GameLayout.jsx';
import { useDispatch } from 'react-redux';
import { startGame, setScore } from '../store/gameSlice.js';
import { playSound } from '../utils/sounds.js';

const COLORS = ['أحمر', 'أزرق', 'أخضر', 'أصفر'];

const randomColor = () => COLORS[Math.floor(Math.random() * COLORS.length)];

function GameMemorySequence({ game, onFinish }) {
  const dispatch = useDispatch();
  const [isStarted, setIsStarted] = useState(false);
  const [sequence, setSequence] = useState([randomColor()]);
  const [index, setIndex] = useState(0);
  const [score, setScoreLocal] = useState(0);

  const handleStart = () => {
    dispatch(startGame({ gameId: game.id, duration: 60 }));
    setIsStarted(true);
    setSequence([randomColor()]);
    setIndex(0);
    setScoreLocal(0);
    dispatch(setScore(0));
  };

  const handleInput = (color) => {
    if (!isStarted) return;
    if (color === sequence[index]) {
      if (index + 1 === sequence.length) {
        playSound('clapping');
        const nextScore = score + 5;
        setScoreLocal(nextScore);
        dispatch(setScore(nextScore));
        if (nextScore >= 15) {
          onFinish({
            status: 'win',
            finalScore: nextScore,
            details: 'ذاكرتك قوية جدًا!'
          });
        } else {
          setSequence((prev) => [...prev, randomColor()]);
          setIndex(0);
        }
      } else {
        setIndex(index + 1);
      }
    } else {
      onFinish({
        status: 'lose',
        finalScore: score,
        details: 'أخطأت في ترتيب الألوان، حاول مرة أخرى.'
      });
    }
  };

  return (
    <GameLayout
      title={game.name}
      description="احفظ ترتيب الألوان ثم اضغط عليها بنفس الترتيب."
      onStart={handleStart}
      onEnd={() =>
        onFinish({
          status: score >= 10 ? 'win' : 'lose',
          finalScore: score,
          details: 'انتهى الوقت! هذا مجموع نقاطك في الذاكرة.'
        })
      }
      isStarted={isStarted}
    >
      <Stack spacing={2}>
        <Chip label={`النقاط: ${score}`} color="primary" />
        <Typography>تسلسل الألوان (اقرأه أو احفظه):</Typography>
        <Typography sx={{ fontWeight: 'bold' }}>{sequence.join(' → ')}</Typography>
        <Typography>اضغط على الأزرار بالترتيب نفسه:</Typography>
        <Box>
          {COLORS.map((c) => (
            <Button
              key={c}
              variant="outlined"
              color="primary"
              size="small"
              sx={{ m: 0.5 }}
              onClick={() => handleInput(c)}
            >
              {c}
            </Button>
          ))}
        </Box>
      </Stack>
    </GameLayout>
  );
}

export default GameMemorySequence;

