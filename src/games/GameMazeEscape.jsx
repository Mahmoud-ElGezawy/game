import { useState } from 'react';
import { Grid, Card, CardActionArea, CardContent, Typography, Stack, Chip } from '@mui/material';
import GameLayout from '../components/GameLayout.jsx';
import { useDispatch } from 'react-redux';
import { startGame, setScore } from '../store/gameSlice.js';
import { playSound } from '../utils/sounds.js';

// متاهة بسيطة 3x3: اللاعب يختار السهم الذي يوصله للخروج
const PATH = [0, 1, 2]; // صف علوي

function GameMazeEscape({ game, onFinish }) {
  const dispatch = useDispatch();
  const [isStarted, setIsStarted] = useState(false);
  const [position, setPosition] = useState(0);
  const [score, setScoreLocal] = useState(0);

  const handleStart = () => {
    dispatch(startGame({ gameId: game.id, duration: 45 }));
    setIsStarted(true);
    setPosition(0);
    setScoreLocal(0);
    dispatch(setScore(0));
  };

  const handleMove = (index) => {
    if (!isStarted) return;
    if (index === PATH[position + 1]) {
      playSound('clapping');
      const nextPos = position + 1;
      setPosition(nextPos);
      if (nextPos === PATH.length - 1) {
        const s = 15;
        setScoreLocal(s);
        dispatch(setScore(s));
        onFinish({
          status: 'win',
          finalScore: s,
          details: 'خرجت من المتاهة بنجاح!'
        });
      }
    } else {
      onFinish({
        status: 'lose',
        finalScore: score,
        details: 'اتخذت طريقًا خاطئًا في المتاهة.'
      });
    }
  };

  return (
    <GameLayout
      title={game.name}
      description="تخيل أنك تتحرك على الصف العلوي من اليسار لليمين، اختر السهم الصحيح حتى تخرج من المتاهة."
      onStart={handleStart}
      onEnd={() =>
        onFinish({
          status: score > 0 ? 'win' : 'lose',
          finalScore: score,
          details: 'انتهى الوقت! هذه نتيجتك في المتاهة.'
        })
      }
      isStarted={isStarted}
    >
      <Stack spacing={2}>
        <Chip label={`الموضع الحالي: ${position + 1}`} />
        <Grid container spacing={1}>
          {Array.from({ length: 3 }).map((_, col) => (
            <Grid item xs={4} key={col}>
              <Card>
                <CardActionArea onClick={() => handleMove(col)}>
                  <CardContent
                    sx={{
                      minHeight: 72,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <Typography variant="h4">➡️</Typography>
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

export default GameMazeEscape;

