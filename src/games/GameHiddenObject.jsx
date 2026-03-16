import { useState } from 'react';
import { Box, Typography, Grid, Card, CardActionArea, CardMedia } from '@mui/material';
import GameLayout from '../components/GameLayout.jsx';
import { useDispatch } from 'react-redux';
import { startGame, setScore } from '../store/gameSlice.js';
import { playSound } from '../utils/sounds.js';

const randomImage = (seed) => `https://picsum.photos/seed/${seed}/200/200`;

function GameHiddenObject({ game, onFinish }) {
  const dispatch = useDispatch();
  const [isStarted, setIsStarted] = useState(false);
  const [targetIndex, setTargetIndex] = useState(0);
  const [images, setImages] = useState([]);
  const [score, setScoreLocal] = useState(0);

  const setupRound = () => {
    const base = Math.floor(Math.random() * 1000);
    const list = Array.from({ length: 6 }, (_, i) => randomImage(base + i));
    const idx = Math.floor(Math.random() * list.length);
    setImages(list);
    setTargetIndex(idx);
  };

  const handleStart = () => {
    dispatch(startGame({ gameId: game.id, duration: 60 }));
    setIsStarted(true);
    setScoreLocal(0);
    dispatch(setScore(0));
    setupRound();
  };

  const handlePick = (idx) => {
    if (!isStarted) return;
    if (idx === targetIndex) {
      playSound('clapping');
      const next = score + 5;
      setScoreLocal(next);
      dispatch(setScore(next));
      if (next >= 15) {
        onFinish({
          status: 'win',
          finalScore: next,
          details: 'رائع! عثرت على العناصر المخفية.'
        });
      } else {
        setupRound();
      }
    } else {
      onFinish({
        status: 'lose',
        finalScore: score,
        details: 'عنصر خاطئ، ركّز أكثر في التفاصيل.'
      });
    }
  };

  return (
    <GameLayout
      title={game.name}
      description="انظر جيدًا إلى الصور ثم حاول العثور على العنصر المطلوب."
      onStart={handleStart}
      onEnd={() =>
        onFinish({
          status: score >= 10 ? 'win' : 'lose',
          finalScore: score,
          details: 'انتهى الوقت! هذا مجموع نقاطك في البحث عن الأشياء.'
        })
      }
      isStarted={isStarted}
    >
      <Typography mb={2}>اضغط على الصورة الصحيحة حسب الوصف من ولي الأمر.</Typography>
      <Grid container spacing={1}>
        {images.map((src, idx) => (
          <Grid item xs={4} key={idx}>
            <Card>
              <CardActionArea onClick={() => handlePick(idx)}>
                <CardMedia component="img" height="120" image={src} alt={`صورة ${idx + 1}`} />
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </GameLayout>
  );
}

export default GameHiddenObject;

