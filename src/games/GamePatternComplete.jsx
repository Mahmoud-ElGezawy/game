import { useState } from 'react';
import { Grid, Card, CardActionArea, CardContent, Typography, Stack, Chip } from '@mui/material';
import GameLayout from '../components/GameLayout.jsx';
import { useDispatch } from 'react-redux';
import { startGame, setScore } from '../store/gameSlice.js';
import { playSound } from '../utils/sounds.js';

const PATTERNS = [
  { seq: ['🔴', '🟢', '🔴', '🟢'], answer: '🔴' },
  { seq: ['🟦', '🟨', '🟦'], answer: '🟨' }
];

const randomPattern = () => PATTERNS[Math.floor(Math.random() * PATTERNS.length)];

function GamePatternComplete({ game, onFinish }) {
  const dispatch = useDispatch();
  const [isStarted, setIsStarted] = useState(false);
  const [current, setCurrent] = useState(randomPattern());
  const [score, setScoreLocal] = useState(0);

  const options = ['🔴', '🟢', '🟦', '🟨'];

  const handleStart = () => {
    dispatch(startGame({ gameId: game.id, duration: 45 }));
    setIsStarted(true);
    setCurrent(randomPattern());
    setScoreLocal(0);
    dispatch(setScore(0));
  };

  const handlePick = (opt) => {
    if (!isStarted) return;
    if (opt === current.answer) {
      playSound('clapping');
      const next = score + 5;
      setScoreLocal(next);
      dispatch(setScore(next));
      if (next >= 15) {
        onFinish({
          status: 'win',
          finalScore: next,
          details: 'أحسنت! أكملت الأنماط البصرية بنجاح.'
        });
      } else {
        setCurrent(randomPattern());
      }
    } else {
      onFinish({
        status: 'lose',
        finalScore: score,
        details: 'رمز غير صحيح، جرّب مرة أخرى.'
      });
    }
  };

  return (
    <GameLayout
      title={game.name}
      description="انظر إلى تسلسل الأشكال ثم اختر الرمز الذي يكمل النمط."
      onStart={handleStart}
      onEnd={() =>
        onFinish({
          status: score >= 10 ? 'win' : 'lose',
          finalScore: score,
          details: 'انتهى الوقت! هذا مجموع نقاطك في إكمال الأنماط.'
        })
      }
      isStarted={isStarted}
    >
      <Stack spacing={2} mb={2}>
        <Chip label={`النقاط: ${score}`} color="primary" />
        <Typography variant="h5">{current.seq.join('   ')}</Typography>
        <Typography>اختر الشكل التالي:</Typography>
      </Stack>
      <Grid container spacing={2}>
        {options.map((opt) => (
          <Grid item xs={3} key={opt}>
            <Card>
              <CardActionArea onClick={() => handlePick(opt)}>
                <CardContent
                  sx={{
                    minHeight: 64,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2rem'
                  }}
                >
                  <Typography>{opt}</Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </GameLayout>
  );
}

export default GamePatternComplete;

