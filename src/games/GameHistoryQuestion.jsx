import { useState } from 'react';
import { Box, Typography, RadioGroup, FormControlLabel, Radio, Button, Stack, Chip } from '@mui/material';
import GameLayout from '../components/GameLayout.jsx';
import { useDispatch } from 'react-redux';
import { startGame, setScore } from '../store/gameSlice.js';
import { playSound } from '../utils/sounds.js';

const QUESTIONS = [
  {
    q: 'من هو أول رئيس لمصر بعد ثورة 1952؟',
    options: ['محمد نجيب', 'جمال عبد الناصر', 'أنور السادات'],
    answer: 'محمد نجيب'
  },
  {
    q: 'في أي قارة تقع الحضارة الفرعونية القديمة؟',
    options: ['آسيا', 'أفريقيا', 'أوروبا'],
    answer: 'أفريقيا'
  }
];

const randomQ = () => QUESTIONS[Math.floor(Math.random() * QUESTIONS.length)];

function GameHistoryQuestion({ game, onFinish }) {
  const dispatch = useDispatch();
  const [isStarted, setIsStarted] = useState(false);
  const [current, setCurrent] = useState(randomQ());
  const [answer, setAnswer] = useState('');
  const [score, setScoreLocal] = useState(0);

  const handleStart = () => {
    dispatch(startGame({ gameId: game.id, duration: 60 }));
    setIsStarted(true);
    setCurrent(randomQ());
    setAnswer('');
    setScoreLocal(0);
    dispatch(setScore(0));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isStarted || !answer) return;
    if (answer === current.answer) {
      playSound('clapping');
      const next = score + 10;
      setScoreLocal(next);
      dispatch(setScore(next));
      onFinish({
        status: 'win',
        finalScore: next,
        details: 'إجابة صحيحة في التاريخ!'
      });
    } else {
      onFinish({
        status: 'lose',
        finalScore: score,
        details: 'إجابة خاطئة، راجع أحداث التاريخ مرة أخرى.'
      });
    }
  };

  return (
    <GameLayout
      title={game.name}
      description="أجب عن أسئلة التاريخ العامة."
      onStart={handleStart}
      onEnd={() =>
        onFinish({
          status: score > 0 ? 'win' : 'lose',
          finalScore: score,
          details: 'انتهى الوقت! هذه نتيجتك في التاريخ.'
        })
      }
      isStarted={isStarted}
    >
      <Box component="form" onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <Chip label={`النقاط: ${score}`} color="primary" />
          <Typography>{current.q}</Typography>
          <RadioGroup value={answer} onChange={(e) => setAnswer(e.target.value)}>
            {current.options.map((opt) => (
              <FormControlLabel key={opt} value={opt} control={<Radio />} label={opt} />
            ))}
          </RadioGroup>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={!isStarted || !answer}
          >
            تأكيد
          </Button>
        </Stack>
      </Box>
    </GameLayout>
  );
}

export default GameHistoryQuestion;

