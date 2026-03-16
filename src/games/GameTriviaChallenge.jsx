import { useState } from 'react';
import { Box, Typography, RadioGroup, FormControlLabel, Radio, Button, Stack, Chip } from '@mui/material';
import GameLayout from '../components/GameLayout.jsx';
import { useDispatch } from 'react-redux';
import { startGame, setScore } from '../store/gameSlice.js';
import { playSound } from '../utils/sounds.js';

const QUESTIONS = [
  {
    q: 'كم عدد الكواكب في المجموعة الشمسية؟',
    options: ['سبعة', 'ثمانية', 'تسعة'],
    answer: 'ثمانية'
  },
  {
    q: 'ما هي أكبر قارة في العالم؟',
    options: ['أفريقيا', 'آسيا', 'أوروبا'],
    answer: 'آسيا'
  },
  {
    q: 'أي من هذه الحيوانات يطير؟',
    options: ['النعامة', 'الخفاش', 'التمساح'],
    answer: 'الخفاش'
  }
];

const randomQ = () => QUESTIONS[Math.floor(Math.random() * QUESTIONS.length)];

function GameTriviaChallenge({ game, onFinish }) {
  const dispatch = useDispatch();
  const [isStarted, setIsStarted] = useState(false);
  const [current, setCurrent] = useState(randomQ());
  const [answer, setAnswer] = useState('');
  const [score, setScoreLocal] = useState(0);

  const handleStart = () => {
    dispatch(startGame({ gameId: game.id, duration: 90 }));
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
      const next = score + 5;
      setScoreLocal(next);
      dispatch(setScore(next));
      if (next >= 15) {
        onFinish({
          status: 'win',
          finalScore: next,
          details: 'أحسنت! معلوماتك العامة قوية.'
        });
      } else {
        setCurrent(randomQ());
        setAnswer('');
      }
    } else {
      onFinish({
        status: 'lose',
        finalScore: score,
        details: 'إجابة خاطئة، جرّب سؤال معلومات عامة آخر.'
      });
    }
  };

  return (
    <GameLayout
      title={game.name}
      description="أجب عن أسئلة معلومات عامة في مختلف المجالات."
      onStart={handleStart}
      onEnd={() =>
        onFinish({
          status: score >= 10 ? 'win' : 'lose',
          finalScore: score,
          details: 'انتهى الوقت! هذه نتيجتك في المعلومات العامة.'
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

export default GameTriviaChallenge;

