import { useState } from 'react';
import { Grid, Card, CardActionArea, CardMedia, Typography, Stack, Chip, Box } from '@mui/material';
import GameLayout from '../components/GameLayout.jsx';
import { useDispatch } from 'react-redux';
import { startGame, setScore } from '../store/gameSlice.js';
import { playSound } from '../utils/sounds.js';

const randomImage = () => `https://picsum.photos/seed/${Math.floor(Math.random() * 1000)}/300/300`;

function GameImagePuzzle({ game, onFinish }) {
  const dispatch = useDispatch();
  const [isStarted, setIsStarted] = useState(false);
  const [image, setImage] = useState(randomImage());
  const [score, setScoreLocal] = useState(0);

  const handleStart = () => {
    dispatch(startGame({ gameId: game.id, duration: 60 }));
    setIsStarted(true);
    setImage(randomImage());
    setScoreLocal(0);
    dispatch(setScore(0));
  };

  const handleSolved = () => {
    if (!isStarted) return;
    playSound('clapping');
    const s = 15;
    setScoreLocal(s);
    dispatch(setScore(s));
    onFinish({
      status: 'win',
      finalScore: s,
      details: 'تخيل أنك جمعت قطع الصورة في ذهنك، أحسنت!'
    });
  };

  return (
    <GameLayout
      title={game.name}
      description="تخيّل أن الصورة مقسومة لقطع، تأملها جيدًا وحاول تخيل كيف ستُجمع."
      onStart={handleStart}
      onEnd={() =>
        onFinish({
          status: score > 0 ? 'win' : 'lose',
          finalScore: score,
          details: 'انتهى الوقت! هذه نتيجتك في لغز الصورة.'
        })
      }
      isStarted={isStarted}
    >
      <Stack spacing={2}>
        <Chip label={`النقاط: ${score}`} color="primary" />
        <Box>
          <Typography mb={1}>انظر إلى الصورة وحاول تذكر تفاصيلها.</Typography>
          <Grid container spacing={1}>
            {Array.from({ length: 4 }).map((_, idx) => (
              <Grid item xs={6} key={idx}>
                <Card>
                  <CardActionArea>
                    <CardMedia component="img" height="120" image={image} alt="صورة لغز" />
                  </CardActionArea>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
        <Typography>بعد أن تتأمل الصورة جيدًا، اضغط على الزر التالي:</Typography>
        <Card>
          <CardActionArea onClick={handleSolved}>
            <Typography align="center" sx={{ py: 1.5, fontWeight: 'bold' }}>
              أتممت اللغز في تخيلي
            </Typography>
          </CardActionArea>
        </Card>
      </Stack>
    </GameLayout>
  );
}

export default GameImagePuzzle;

