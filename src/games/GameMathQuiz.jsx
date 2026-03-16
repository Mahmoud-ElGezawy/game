import { useState, useEffect } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Stack,
  Chip
} from '@mui/material';
import GameLayout from '../components/GameLayout.jsx';
import { useDispatch } from 'react-redux';
import { startGame, setScore } from '../store/gameSlice.js';
import { playSound } from '../utils/sounds.js';

const OPERATIONS = ['+', '-', '×'];

const makeQuestion = () => {
  const a = Math.floor(Math.random() * 20) + 1;
  const b = Math.floor(Math.random() * 20) + 1;
  const op = OPERATIONS[Math.floor(Math.random() * OPERATIONS.length)];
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

function GameMathQuiz({ game, onFinish }) {
  const dispatch = useDispatch();
  const [isStarted, setIsStarted] = useState(false);
  const [question, setQuestion] = useState(makeQuestion());
  const [input, setInput] = useState('');
  const [score, setScoreLocal] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (!isStarted) return;
    setQuestion(makeQuestion());
    setInput('');
    setFeedback('');
  }, [isStarted]);

  const handleStart = () => {
    dispatch(startGame({ gameId: game.id, duration: 60 }));
    setIsStarted(true);
    setQuestion(makeQuestion());
    setScoreLocal(0);
    setTotalQuestions(0);
    setFeedback('');
  };

  const handleAnswer = (e) => {
    e.preventDefault();
    if (!isStarted) return;
    const value = Number(input);
    const correct = value === question.answer;
    setTotalQuestions((n) => n + 1);
    if (correct) {
      playSound('clapping');
      setScoreLocal((s) => {
        const next = s + 5;
        dispatch(setScore(next));
        return next;
      });
      setFeedback('إجابة صحيحة! أحسنت 👏');
    } else {
      setFeedback(`الإجابة الصحيحة هي ${question.answer}`);
    }
    setQuestion(makeQuestion());
    setInput('');
  };

  const handleEnd = () => {
    const passed = score >= 20;
    onFinish({
      status: passed ? 'win' : 'lose',
      finalScore: score,
      details: passed
        ? 'رائع! أجبت على عدد جيد من الأسئلة.'
        : 'يمكنك المحاولة مرة أخرى لتحسين نتيجتك.'
    });
  };

  return (
    <GameLayout
      title={game.name}
      description="أجب عن أكبر عدد ممكن من مسائل الجمع والطرح والضرب قبل انتهاء الوقت."
      onStart={handleStart}
      onEnd={handleEnd}
      isStarted={isStarted}
    >
      <Box component="form" onSubmit={handleAnswer}>
        <Stack spacing={2}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Chip
              color="primary"
              label={`السؤال رقم ${totalQuestions + 1}`}
              sx={{ fontWeight: 'bold' }}
            />
            <Chip label={`النقاط: ${score}`} color="secondary" />
          </Stack>
          <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
            {question.a} {question.op} {question.b} = ؟
          </Typography>
          <TextField
            label="اكتب الناتج هنا"
            type="number"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            fullWidth
            disabled={!isStarted}
          />
          {feedback && (
            <Typography color="secondary" sx={{ fontWeight: 'bold' }}>
              {feedback}
            </Typography>
          )}
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={!isStarted || !input}
          >
            تأكيد الإجابة
          </Button>
        </Stack>
      </Box>
    </GameLayout>
  );
}

export default GameMathQuiz;

