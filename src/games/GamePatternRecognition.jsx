import { useState } from 'react';
import { Grid, Card, CardActionArea, CardContent, Typography, Stack, Chip } from '@mui/material';
import GameLayout from '../components/GameLayout.jsx';
import { useDispatch } from 'react-redux';
import { startGame, setScore } from '../store/gameSlice.js';
import { playSound } from '../utils/sounds.js';

const SEQUENCES = [
  { seq: [2, 4, 6, 8], answer: 10 },
  { seq: [3, 6, 9, 12], answer: 15 },
  { seq: [5, 10, 15], answer: 20 }
];

const randomSeq = () => SEQUENCES[Math.floor(Math.random() * SEQUENCES.length)];

function GamePatternRecognition({ game, onFinish }) {
  const dispatch = useDispatch();
  const [isStarted, setIsStarted] = useState(false);
  const [current, setCurrent] = useState(randomSeq());
  const [score, setScoreLocal] = useState(0);

  const optionsFor = (answer) => {
    const opts = [answer];
    while (opts.length < 4) {
      const v = answer + (Math.floor(Math.random() * 5) - 2);
      if (!opts.includes(v) && v > 0) opts.push(v);
    }
    return opts.sort(() => Math.random() - 0.5);
  };

  const [choices, setChoices] = useState(optionsFor(current.answer));

  const handleStart = () => {
    dispatch(startGame({ gameId: game.id, duration: 60 }));
    setIsStarted(true);
    const s = randomSeq();
    setCurrent(s);
    setChoices(optionsFor(s.answer));
    setScoreLocal(0);
    dispatch(setScore(0));
  };

  const nextRound = () => {
    const s = randomSeq();
    setCurrent(s);
    setChoices(optionsFor(s.answer));
  };

  const handlePick = (val) => {
    if (!isStarted) return;
    if (val === current.answer) {
      playSound('clapping');
      const next = score + 5;
      setScoreLocal(next);
      dispatch(setScore(next));
      if (next >= 15) {
        onFinish({
          status: 'win',
          finalScore: next,
          details: 'رائع! عرفت الأنماط العددية بسهولة.'
        });
      } else {
        nextRound();
      }
    } else {
      onFinish({
        status: 'lose',
        finalScore: score,
        details: 'اختيار غير صحيح، جرّب لعبة منطقية أخرى.'
      });
    }
  };

  return (
    <GameLayout
      title={game.name}
      description="انظر إلى تسلسل الأرقام ثم اختر الرقم المناسب لإكمال النمط."
      onStart={handleStart}
      onEnd={() =>
        onFinish({
          status: score >= 10 ? 'win' : 'lose',
          finalScore: score,
          details: 'انتهى الوقت! هذا مجموع نقاطك في الأنماط.'
        })
      }
      isStarted={isStarted}
    >
      <Stack spacing={2} mb={2}>
        <Chip label={`النقاط: ${score}`} color="primary" />
        <Typography variant="h6">
          النمط: {current.seq.join(' ، ')} ، ...
        </Typography>
        <Typography>اختر الرقم الذي يكمل النمط:</Typography>
      </Stack>
      <Grid container spacing={2}>
        {choices.map((c) => (
          <Grid item xs={6} key={c}>
            <Card>
              <CardActionArea onClick={() => handlePick(c)}>
                <CardContent
                  sx={{
                    minHeight: 64,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}
                >
                  <Typography variant="h6">{c}</Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </GameLayout>
  );
}

export default GamePatternRecognition;

