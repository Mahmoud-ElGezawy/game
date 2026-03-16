import { useState } from 'react';
import { Grid, Card, CardActionArea, CardContent, Typography, Stack } from '@mui/material';
import GameLayout from '../components/GameLayout.jsx';
import { useDispatch } from 'react-redux';
import { startGame } from '../store/gameSlice.js';

const SHAPES = [
  { name: 'دائرة', symbol: '⚪' },
  { name: 'مربع', symbol: '⬜' },
  { name: 'مثلث', symbol: '🔺' },
  { name: 'نجمة', symbol: '⭐' }
];

function GameShapeMatch({ game, onFinish }) {
  const dispatch = useDispatch();
  const [isStarted, setIsStarted] = useState(false);
  const [target, setTarget] = useState(SHAPES[0]);
  const [score, setScoreLocal] = useState(0);

  const randomShape = () => {
    const idx = Math.floor(Math.random() * SHAPES.length);
    setTarget(SHAPES[idx]);
  };

  const handleStart = () => {
    dispatch(startGame({ gameId: game.id, duration: 35 }));
    setIsStarted(true);
    randomShape();
  };

  const handlePick = (shape) => {
    if (!isStarted) return;
    if (shape.name === target.name) {
      const next = score + 2;
      setScoreLocal(next);
      randomShape();
      if (next >= 10) {
        onFinish({
          status: 'win',
          finalScore: next,
          details: 'أحسنت! ميّزت كل الأشكال المطلوبة.'
        });
      }
    } else {
      onFinish({
        status: 'lose',
        finalScore: score,
        details: 'اختيار خاطئ، ركّز أكثر في المرة القادمة.'
      });
    }
  };

  return (
    <GameLayout
      title={game.name}
      description="اقرأ اسم الشكل ثم اضغط على الرمز الصحيح."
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
          اختَر الشكل:
          {' '}
          <span style={{ fontSize: '1.6rem', marginInlineStart: 8 }}>
            {target.symbol}
          </span>
          {' '}
          ({target.name})
        </Typography>
        <Typography>النقاط: {score}</Typography>
      </Stack>
      <Grid container spacing={2}>
        {SHAPES.map((shape) => (
          <Grid item xs={3} key={shape.name}>
            <Card>
              <CardActionArea onClick={() => handlePick(shape)}>
                <CardContent
                  sx={{
                    minHeight: 72,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2rem'
                  }}
                >
                  <Typography>{shape.symbol}</Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </GameLayout>
  );
}

export default GameShapeMatch;

