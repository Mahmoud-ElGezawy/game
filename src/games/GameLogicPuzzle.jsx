import { useState } from 'react';
import { Box, Typography, RadioGroup, FormControlLabel, Radio, Button, Stack, Chip } from '@mui/material';
import GameLayout from '../components/GameLayout.jsx';
import { useDispatch } from 'react-redux';
import { startGame, setScore } from '../store/gameSlice.js';
import { playSound } from '../utils/sounds.js';

const PUZZLES = [
  {
    question: 'إذا كان جميع القطط حيوانات، وبعض الحيوانات أليفة، فهل يمكن أن تكون بعض القطط أليفة؟',
    options: ['نعم', 'لا'],
    answer: 'نعم'
  },
  {
    question: 'في عائلة فيها ٣ أولاد، لكل ولد أخت واحدة فقط. كم عدد البنات؟',
    options: ['واحدة', 'اثنتان', 'ثلاثة'],
    answer: 'واحدة'
  }
];

const randomPuzzle = () => PUZZLES[Math.floor(Math.random() * PUZZLES.length)];

function GameLogicPuzzle({ game, onFinish }) {
  const dispatch = useDispatch();
  const [isStarted, setIsStarted] = useState(false);
  const [current, setCurrent] = useState(randomPuzzle());
  const [answer, setAnswer] = useState('');
  const [score, setScoreLocal] = useState(0);

  const handleStart = () => {
    dispatch(startGame({ gameId: game.id, duration: 60 }));
    setIsStarted(true);
    setCurrent(randomPuzzle());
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
        details: 'أحسنت! حللت اللغز المنطقي بشكل صحيح.'
      });
    } else {
      onFinish({
        status: 'lose',
        finalScore: score,
        details: 'إجابة غير صحيحة، جرّب لغزًا آخر.'
      });
    }
  };

  return (
    <GameLayout
      title={game.name}
      description="اقرأ اللغز المنطقي بتأنٍ ثم اختر الإجابة الصحيحة."
      onStart={handleStart}
      onEnd={() =>
        onFinish({
          status: score > 0 ? 'win' : 'lose',
          finalScore: score,
          details: 'انتهى الوقت! هذه هي نتيجتك في الألغاز المنطقية.'
        })
      }
      isStarted={isStarted}
    >
      <Box component="form" onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <Chip label={`النقاط: ${score}`} color="primary" />
          <Typography>{current.question}</Typography>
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
            تأكيد الإجابة
          </Button>
        </Stack>
      </Box>
    </GameLayout>
  );
}

export default GameLogicPuzzle;

