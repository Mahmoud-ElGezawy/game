import { useState } from 'react';
import { Box, Typography, TextField, Button, Stack, Chip } from '@mui/material';
import GameLayout from '../components/GameLayout.jsx';
import { useDispatch } from 'react-redux';
import { startGame, setScore } from '../store/gameSlice.js';
import { playSound } from '../utils/sounds.js';

const randomOp = () => ['+', '-', '×'][Math.floor(Math.random() * 3)];

const makeQuestion = () => {
  const a = Math.floor(Math.random() * 20) + 1;
  const b = Math.floor(Math.random() * 20) + 1;
  const op = randomOp();
  let answer;
  switch (op) {
    case '+':
      answer = a + b;
      break;
    case '-':
      answer = a - b;
      break;
    default:
      answer = a * b;
      break;
  }
  return { a, b, op, answer };
};

function GameQuickCalc({ game, onFinish }) {
  const dispatch = useDispatch();
  const [isStarted, setIsStarted] = useState(false);
  const [question, setQuestion] = useState(makeQuestion());
  const [input, setInput] = useState('');
  const [score, setScoreLocal] = useState(0);

  const handleStart = () => {
    dispatch(startGame({ gameId: game.id, duration: 45 }));
    setIsStarted(true);
    setQuestion(makeQuestion());
    setInput('');
    setScoreLocal(0);
    dispatch(setScore(0));
  };

  const handleAnswer = (e) => {
    e.preventDefault();
    if (!isStarted) return;
    const val = Number(input);
    if (val === question.answer) {
      playSound('clapping');
      const next = score + 3;
      setScoreLocal(next);
      dispatch(setScore(next));
      setQuestion(makeQuestion());
      setInput('');
    } else {
      onFinish({
        status: 'lose',
        finalScore: score,
        details: 'إجابة خاطئة، حاول لعبة حساب أخرى.'
      });
    }
  };

  return (
    <GameLayout
      title={game.name}
      description="احسب بسرعة ناتج المسائل قبل انتهاء الوقت."
      onStart={handleStart}
      onEnd={() =>
        onFinish({
          status: score >= 12 ? 'win' : 'lose',
          finalScore: score,
          details: 'انتهى الوقت! هذا مجموع نقاطك في الحساب السريع.'
        })
      }
      isStarted={isStarted}
    >
      <Box component="form" onSubmit={handleAnswer}>
        <Stack spacing={2}>
          <Chip label={`النقاط: ${score}`} color="primary" />
          <Typography variant="h5">
            {question.a} {question.op} {question.b} = ؟
          </Typography>
          <TextField
            label="الإجابة"
            type="number"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            fullWidth
            disabled={!isStarted}
          />
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={!isStarted || !input}
          >
            تأكيد
          </Button>
        </Stack>
      </Box>
    </GameLayout>
  );
}

export default GameQuickCalc;

