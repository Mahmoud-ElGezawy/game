import { useState } from 'react';
import { Grid, Card, CardActionArea, CardContent, Typography, Stack, Chip, Button } from '@mui/material';
import GameLayout from '../components/GameLayout.jsx';
import { useDispatch } from 'react-redux';
import { startGame, setScore } from '../store/gameSlice.js';
import { playSound } from '../utils/sounds.js';

const EMOJIS = ['🐶', '🐱', '🐰', '🦊', '🐸', '🐼', '🐵', '🦁'];

const randomGrid = () =>
  Array.from({ length: 9 }, () => EMOJIS[Math.floor(Math.random() * EMOJIS.length)]);

function GameMemoryGrid({ game, onFinish }) {
  const dispatch = useDispatch();
  const [isStarted, setIsStarted] = useState(false);
  const [grid, setGrid] = useState(randomGrid());
  const [hidden, setHidden] = useState(false);
  const [target, setTarget] = useState(grid[0]);
  const [score, setScoreLocal] = useState(0);

  const handleStart = () => {
    dispatch(startGame({ gameId: game.id, duration: 60 }));
    setIsStarted(true);
    const g = randomGrid();
    setGrid(g);
    setTarget(g[Math.floor(Math.random() * g.length)]);
    setHidden(false);
    setScoreLocal(0);
    dispatch(setScore(0));
  };

  const handleHide = () => {
    if (!isStarted) return;
    setHidden(true);
  };

  const handlePick = (index) => {
    if (!isStarted || !hidden) return;
    const correct = grid[index] === target;
    if (correct) {
      playSound('clapping');
      const next = score + 5;
      setScoreLocal(next);
      dispatch(setScore(next));
      if (next >= 15) {
        onFinish({
          status: 'win',
          finalScore: next,
          details: 'ذاكرتك البصرية ممتازة!'
        });
      } else {
        const g = randomGrid();
        setGrid(g);
        setTarget(g[Math.floor(Math.random() * g.length)]);
        setHidden(false);
      }
    } else {
      onFinish({
        status: 'lose',
        finalScore: score,
        details: 'اختيار خاطئ، حاول تذكر أماكن الرموز جيدًا.'
      });
    }
  };

  return (
    <GameLayout
      title={game.name}
      description="انظر إلى شبكة الرموز، ثم عند إخفائها حاول أن تضغط على الخانة التي تحتوي على الرمز المطلوب."
      onStart={handleStart}
      onEnd={() =>
        onFinish({
          status: score >= 10 ? 'win' : 'lose',
          finalScore: score,
          details: 'انتهى الوقت! هذه نتيجتك في شبكة الذاكرة.'
        })
      }
      isStarted={isStarted}
    >
      <Stack spacing={2}>
        <Chip label={`النقاط: ${score}`} color="primary" />
        <Typography>ابحث عن الرمز: {target}</Typography>
        {!hidden && (
          <Button variant="outlined" color="primary" onClick={handleHide} disabled={!isStarted}>
            إخفاء الشبكة
          </Button>
        )}
        <Grid container spacing={1}>
          {Array.from({ length: 9 }).map((_, idx) => (
            <Grid item xs={4} key={idx}>
              <Card>
                <CardActionArea onClick={() => handlePick(idx)}>
                  <CardContent
                    sx={{
                      minHeight: 64,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <Typography variant="h4">
                      {hidden ? '❓' : grid[idx]}
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Stack>
    </GameLayout>
  );
}

export default GameMemoryGrid;

