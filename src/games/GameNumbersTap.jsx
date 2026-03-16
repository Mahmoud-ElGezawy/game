import { useState } from 'react';
import { Grid, Card, CardActionArea, CardContent, Typography, Stack, Chip } from '@mui/material';
import GameLayout from '../components/GameLayout.jsx';
import { useDispatch } from 'react-redux';
import { startGame } from '../store/gameSlice.js';
import { playSound } from '../utils/sounds.js';

const randomTarget = () => Math.floor(Math.random() * 9) + 1;

function GameNumbersTap({ game, onFinish }) {
  const dispatch = useDispatch();
  const [isStarted, setIsStarted] = useState(false);
  const [target, setTarget] = useState(randomTarget());
  const [score, setScoreLocal] = useState(0);

  const handleStart = () => {
    dispatch(startGame({ gameId: game.id, duration: 40 }));
    setIsStarted(true);
    setTarget(randomTarget());
    setScoreLocal(0);
  };

  const handlePick = (number) => {
    if (!isStarted) return;
    if (number === target) {
      playSound('clapping');
      const next = score + 2;
      setScoreLocal(next);
      if (next >= 10) {
        onFinish({
          status: 'win',
          finalScore: next,
          details: 'رائع! ميّزت الأرقام بشكل ممتاز.'
        });
      } else {
        setTarget(randomTarget());
      }
    } else {
      onFinish({
        status: 'lose',
        finalScore: score,
        details: 'رقم غير صحيح، حاول مرة أخرى.'
      });
    }
  };

  return (
    <GameLayout
      title={game.name}
      description="اقرأ الرقم المطلوب ثم اضغط على نفس الرقم من الشبكة."
      onStart={handleStart}
      onEnd={() =>
        onFinish({
          status: score >= 8 ? 'win' : 'lose',
          finalScore: score,
          details: 'انتهى الوقت! هذا مجموع نقاطك في الأرقام.'
        })
      }
      isStarted={isStarted}
    >
      <Stack spacing={2} mb={2}>
        <Chip label={`اضغط على الرقم: ${target}`} color="primary" sx={{ fontWeight: 'bold' }} />
        <Typography>النقاط: {score}</Typography>
      </Stack>
      <Grid container spacing={1}>
        {Array.from({ length: 9 }, (_, i) => i + 1).map((n) => (
          <Grid item xs={4} key={n}>
            <Card>
              <CardActionArea onClick={() => handlePick(n)}>
                <CardContent
                  sx={{
                    minHeight: 64,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                    {n}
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

export default GameNumbersTap;

