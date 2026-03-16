import { useState, useEffect } from 'react';
import { Grid, Card, CardActionArea, CardMedia, Typography } from '@mui/material';
import GameLayout from '../components/GameLayout.jsx';
import { useDispatch } from 'react-redux';
import { startGame } from '../store/gameSlice.js';

const randomImageUrl = (seed) =>
  `https://picsum.photos/seed/${seed}/200/200`;

function GameFindDifferent({ game, onFinish }) {
  const dispatch = useDispatch();
  const [isStarted, setIsStarted] = useState(false);
  const [differentIndex, setDifferentIndex] = useState(0);
  const [images, setImages] = useState([]);

  const setupRound = () => {
    const diffIndex = Math.floor(Math.random() * 4);
    setDifferentIndex(diffIndex);
    const baseSeed = Math.floor(Math.random() * 1000);
    const list = Array.from({ length: 4 }, (_, i) =>
      i === diffIndex ? randomImageUrl(baseSeed + 1) : randomImageUrl(baseSeed)
    );
    setImages(list);
  };

  useEffect(() => {
    setupRound();
  }, []);

  const handleStart = () => {
    dispatch(startGame({ gameId: game.id, duration: 30 }));
    setIsStarted(true);
  };

  const handleClick = (index) => {
    if (!isStarted) return;
    const win = index === differentIndex;
    onFinish({
      status: win ? 'win' : 'lose',
      finalScore: win ? 10 : 0,
      details: win ? 'أحسنت! وجدت الصورة المختلفة.' : 'حاول مرة أخرى.'
    });
  };

  return (
    <GameLayout
      title={game.name}
      description="اضغط على الصورة المختلفة قبل انتهاء الوقت."
      onStart={handleStart}
      onEnd={() =>
        onFinish({
          status: 'lose',
          finalScore: 0,
          details: 'انتهت اللعبة قبل اختيار صورة صحيحة.'
        })
      }
      isStarted={isStarted}
    >
      <Grid container spacing={2}>
        {images.map((src, index) => (
          <Grid item xs={6} key={index}>
            <Card>
              <CardActionArea onClick={() => handleClick(index)}>
                <CardMedia component="img" height="160" image={src} alt={`صورة ${index + 1}`} />
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
      {!isStarted && (
        <Typography mt={2} color="text.secondary">
          اضغط "ابدأ اللعبة" أولاً ثم اختر الصورة المختلفة.
        </Typography>
      )}
    </GameLayout>
  );
}

export default GameFindDifferent;

