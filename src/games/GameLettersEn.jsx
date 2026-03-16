import { useState } from 'react';
import { Grid, Card, CardActionArea, CardContent, Typography, Stack, Chip } from '@mui/material';
import GameLayout from '../components/GameLayout.jsx';
import { useDispatch } from 'react-redux';
import { startGame } from '../store/gameSlice.js';
import { playSound } from '../utils/sounds.js';

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

const randomLetter = () => LETTERS[Math.floor(Math.random() * LETTERS.length)];

function GameLettersEn({ game, onFinish }) {
  const dispatch = useDispatch();
  const [isStarted, setIsStarted] = useState(false);
  const [target, setTarget] = useState(randomLetter());
  const [options, setOptions] = useState(LETTERS.slice(0, 6));
  const [score, setScoreLocal] = useState(0);

  const setupRound = () => {
    const t = randomLetter();
    setTarget(t);
    const shuffled = [...LETTERS].sort(() => Math.random() - 0.5).slice(0, 6);
    if (!shuffled.includes(t)) shuffled[0] = t;
    setOptions(shuffled.sort());
  };

  const handleStart = () => {
    dispatch(startGame({ gameId: game.id, duration: 45 }));
    setIsStarted(true);
    setupRound();
    setScoreLocal(0);
  };

  const handlePick = (letter) => {
    if (!isStarted) return;
    if (letter === target) {
      playSound('clapping');
      const next = score + 2;
      setScoreLocal(next);
      if (next >= 12) {
        onFinish({
          status: 'win',
          finalScore: next,
          details: 'أحسنت! تعرّفت على الكثير من الحروف الإنجليزية.'
        });
      } else {
        setupRound();
      }
    } else {
      onFinish({
        status: 'lose',
        finalScore: score,
        details: 'حرف غير صحيح، حاول مرة أخرى في جولة جديدة.'
      });
    }
  };

  return (
    <GameLayout
      title={game.name}
      description="استمع لاسم الحرف (مع ولي الأمر) ثم اضغط على الحرف الإنجليزي الصحيح."
      onStart={handleStart}
      onEnd={() =>
        onFinish({
          status: score >= 8 ? 'win' : 'lose',
          finalScore: score,
          details: 'انتهى الوقت! هذا مجموع نقاطك في الحروف.'
        })
      }
      isStarted={isStarted}
    >
      <Stack spacing={2} mb={2}>
        <Chip label={`اختر الحرف: ${target}`} color="primary" sx={{ fontWeight: 'bold' }} />
        <Typography>النقاط: {score}</Typography>
      </Stack>
      <Grid container spacing={2}>
        {options.map((letter) => (
          <Grid item xs={4} key={letter}>
            <Card>
              <CardActionArea onClick={() => handlePick(letter)}>
                <CardContent
                  sx={{
                    minHeight: 72,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2rem'
                  }}
                >
                  <Typography>{letter}</Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </GameLayout>
  );
}

export default GameLettersEn;

