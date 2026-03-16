import { useState } from 'react';
import { Grid, Card, CardActionArea, CardContent, Typography, Stack, Chip, Button } from '@mui/material';
import GameLayout from '../components/GameLayout.jsx';
import { useDispatch } from 'react-redux';
import { startGame, setScore } from '../store/gameSlice.js';
import { playSound } from '../utils/sounds.js';

const randomNumbers = () =>
  Array.from({ length: 5 }, () => Math.floor(Math.random() * 20) + 1);

function GameNumberOrder({ game, onFinish }) {
  const dispatch = useDispatch();
  const [isStarted, setIsStarted] = useState(false);
  const [numbers, setNumbers] = useState(randomNumbers());
  const [selected, setSelected] = useState([]);
  const [score, setScoreLocal] = useState(0);

  const handleStart = () => {
    dispatch(startGame({ gameId: game.id, duration: 60 }));
    setIsStarted(true);
    setNumbers(randomNumbers());
    setSelected([]);
    setScoreLocal(0);
    dispatch(setScore(0));
  };

  const handleSelect = (n) => {
    if (!isStarted) return;
    if (selected.includes(n)) return;
    setSelected([...selected, n]);
  };

  const handleCheck = () => {
    if (!isStarted) return;
    const sorted = [...numbers].sort((a, b) => a - b);
    const ok = JSON.stringify(sorted) === JSON.stringify(selected);
    if (ok) {
      playSound('clapping');
      const next = 15;
      setScoreLocal(next);
      dispatch(setScore(next));
      onFinish({
        status: 'win',
        finalScore: next,
        details: 'رتبت الأرقام تصاعديًا بشكل صحيح!'
      });
    } else {
      onFinish({
        status: 'lose',
        finalScore: score,
        details: 'الترتيب غير صحيح، حاول مرة أخرى.'
      });
    }
  };

  return (
    <GameLayout
      title={game.name}
      description="اضغط على الأرقام بالترتيب التصاعدي من الأصغر إلى الأكبر ثم تحقق من إجابتك."
      onStart={handleStart}
      onEnd={() =>
        onFinish({
          status: score > 0 ? 'win' : 'lose',
          finalScore: score,
          details: 'انتهى الوقت! هذه نتيجتك في ترتيب الأرقام.'
        })
      }
      isStarted={isStarted}
    >
      <Stack spacing={2}>
        <Chip label={`النقاط: ${score}`} color="primary" />
        <Typography>اضغط على الأرقام بالترتيب:</Typography>
        <Grid container spacing={1}>
          {numbers.map((n) => (
            <Grid item xs={4} key={n}>
              <Card>
                <CardActionArea onClick={() => handleSelect(n)}>
                  <CardContent
                    sx={{
                      minHeight: 64,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <Typography variant="h5">{n}</Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
        <Typography>الترتيب الذي اخترته: {selected.join(' ، ')}</Typography>
        <Button
          variant="contained"
          color="primary"
          onClick={handleCheck}
          disabled={!isStarted || selected.length !== numbers.length}
        >
          تحقق من الترتيب
        </Button>
      </Stack>
    </GameLayout>
  );
}

export default GameNumberOrder;

