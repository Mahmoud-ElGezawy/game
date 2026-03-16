import { useState } from 'react';
import { Grid, Card, CardActionArea, CardContent, Typography, Stack } from '@mui/material';
import GameLayout from '../components/GameLayout.jsx';
import { useDispatch } from 'react-redux';
import { startGame } from '../store/gameSlice.js';
import { playSound } from '../utils/sounds.js';

const ANIMALS = [
  { name: 'كلب', symbol: '🐶' },
  { name: 'قطة', symbol: '🐱' },
  { name: 'أرنب', symbol: '🐰' },
  { name: 'أسد', symbol: '🦁' },
  { name: 'بقرة', symbol: '🐮' }
];

function randomSubset(arr, size) {
  return [...arr].sort(() => Math.random() - 0.5).slice(0, size);
}

function GameTapAnimal({ game, onFinish }) {
  const dispatch = useDispatch();
  const [isStarted, setIsStarted] = useState(false);
  const [target, setTarget] = useState(ANIMALS[0]);
  const [options, setOptions] = useState(randomSubset(ANIMALS, 3));
  const [score, setScoreLocal] = useState(0);

  const newRound = () => {
    const subset = randomSubset(ANIMALS, 3);
    setOptions(subset);
    const idx = Math.floor(Math.random() * subset.length);
    setTarget(subset[idx]);
  };

  const handleStart = () => {
    dispatch(startGame({ gameId: game.id, duration: 30 }));
    setIsStarted(true);
    newRound();
  };

  const handlePick = (animal) => {
    if (!isStarted) return;
    if (animal.name === target.name) {
      playSound('clapping');
      const next = score + 2;
      setScoreLocal(next);
      if (next >= 10) {
        onFinish({
          status: 'win',
          finalScore: next,
          details: 'رائع! ضغطت على الحيوانات الصحيحة.'
        });
      } else {
        newRound();
      }
    } else {
      playSound('click');
      onFinish({
        status: 'lose',
        finalScore: score,
        details: 'ضغطت على حيوان مختلف، جرّب مرة أخرى.'
      });
    }
  };

  return (
    <GameLayout
      title={game.name}
      description="اقرأ اسم الحيوان ثم اضغط على الرمز الصحيح."
      onStart={handleStart}
      onEnd={() =>
        onFinish({
          status: score >= 8 ? 'win' : 'lose',
          finalScore: score,
          details: 'انتهى الوقت! هذا مجموع نقاطك.'
        })
      }
      isStarted={isStarted}
    >
      <Stack spacing={2} mb={2}>
        <Typography>
          ابحث عن الحيوان:
          {' '}
          <span style={{ fontSize: '1.8rem', marginInlineStart: 8 }}>
            {target.symbol}
          </span>
          {' '}
          ({target.name})
        </Typography>
        <Typography>النقاط: {score}</Typography>
      </Stack>
      <Grid container spacing={2}>
        {options.map((animal) => (
          <Grid item xs={4} key={animal.name}>
            <Card>
              <CardActionArea onClick={() => handlePick(animal)}>
                <CardContent
                  sx={{
                    minHeight: 72,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2rem'
                  }}
                >
                  <Typography>{animal.symbol}</Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </GameLayout>
  );
}

export default GameTapAnimal;

