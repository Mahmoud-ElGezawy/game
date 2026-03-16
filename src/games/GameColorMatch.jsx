import { useState } from 'react';
import { Grid, Card, CardActionArea, CardContent, Typography, Stack, Chip } from '@mui/material';
import GameLayout from '../components/GameLayout.jsx';
import { useDispatch } from 'react-redux';
import { startGame } from '../store/gameSlice.js';

const COLORS = [
  { name: 'أحمر', value: '#ef5350' },
  { name: 'أزرق', value: '#42a5f5' },
  { name: 'أخضر', value: '#66bb6a' },
  { name: 'أصفر', value: '#ffeb3b' }
];

function GameColorMatch({ game, onFinish }) {
  const dispatch = useDispatch();
  const [isStarted, setIsStarted] = useState(false);
  const [target, setTarget] = useState(COLORS[0]);
  const [score, setScoreLocal] = useState(0);
  const [round, setRound] = useState(0);

  const newRound = () => {
    const idx = Math.floor(Math.random() * COLORS.length);
    setTarget(COLORS[idx]);
    setRound((r) => r + 1);
  };

  const handleStart = () => {
    dispatch(startGame({ gameId: game.id, duration: 40 }));
    setIsStarted(true);
    setRound(1);
    const idx = Math.floor(Math.random() * COLORS.length);
    setTarget(COLORS[idx]);
  };

  const handlePick = (color) => {
    if (!isStarted) return;
    if (color.name === target.name) {
      const nextScore = score + 3;
      setScoreLocal(nextScore);
      if (round >= 5) {
        onFinish({
          status: 'win',
          finalScore: nextScore,
          details: 'أحسنت! طابقت كل الألوان المطلوبة.'
        });
      } else {
        newRound();
      }
    } else {
      onFinish({
        status: 'lose',
        finalScore: score,
        details: 'اختيار غير صحيح، حاول مرة أخرى في الجولة القادمة.'
      });
    }
  };

  return (
    <GameLayout
      title={game.name}
      description="اضغط على المربع ذو اللون المطلوب."
      onStart={handleStart}
      onEnd={() =>
        onFinish({
          status: score >= 9 ? 'win' : 'lose',
          finalScore: score,
          details: 'انتهى الوقت! هذا مجموع نقاطك.'
        })
      }
      isStarted={isStarted}
    >
      <Stack spacing={2} alignItems="flex-start" mb={2}>
        <Typography>الجولة رقم: {round}</Typography>
        <Typography>النقاط الحالية: {score}</Typography>
        <Chip
          label={`اختر اللون: ${target.name}`}
          sx={{ backgroundColor: target.value, color: '#000', fontWeight: 'bold' }}
        />
      </Stack>
      <Grid container spacing={2}>
        {COLORS.map((c) => (
          <Grid item xs={6} key={c.name}>
            <Card>
              <CardActionArea onClick={() => handlePick(c)}>
                <CardContent
                  sx={{
                    minHeight: 72,
                    backgroundColor: c.value
                  }}
                >
                  <Typography align="center" sx={{ fontWeight: 'bold' }}>
                    {c.name}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </GameLayout>
  );
}

export default GameColorMatch;

