import { useState } from 'react';
import { Box, Typography, TextField, Button, Stack, Chip } from '@mui/material';
import GameLayout from '../components/GameLayout.jsx';
import { useDispatch } from 'react-redux';
import { startGame, setScore } from '../store/gameSlice.js';
import { playSound } from '../utils/sounds.js';

const SENTENCES = [
  'أنا أحب البرمجة',
  'القراءة تفتح العقول',
  'التعلم ممتع كل يوم'
];

const randomSentence = () => SENTENCES[Math.floor(Math.random() * SENTENCES.length)];

function GameSpeedTyping({ game, onFinish }) {
  const dispatch = useDispatch();
  const [isStarted, setIsStarted] = useState(false);
  const [target, setTarget] = useState(randomSentence());
  const [input, setInput] = useState('');
  const [score, setScoreLocal] = useState(0);

  const handleStart = () => {
    dispatch(startGame({ gameId: game.id, duration: 60 }));
    setIsStarted(true);
    setTarget(randomSentence());
    setInput('');
    setScoreLocal(0);
    dispatch(setScore(0));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isStarted) return;
    if (input.trim() === target) {
      playSound('clapping');
      const next = score + 10;
      setScoreLocal(next);
      dispatch(setScore(next));
      onFinish({
        status: 'win',
        finalScore: next,
        details: 'كتابة سريعة ودقيقة! ممتاز.'
      });
    } else {
      onFinish({
        status: 'lose',
        finalScore: score,
        details: 'النص غير مطابق، حاول أن تكتب بدقة أكبر.'
      });
    }
  };

  return (
    <GameLayout
      title={game.name}
      description="انسخ الجملة العربية بسرعة وبدقة في الحقل المخصص."
      onStart={handleStart}
      onEnd={() =>
        onFinish({
          status: score > 0 ? 'win' : 'lose',
          finalScore: score,
          details: 'انتهى الوقت! هذه نتيجتك في سرعة الكتابة.'
        })
      }
      isStarted={isStarted}
    >
      <Box component="form" onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <Chip label={`النقاط: ${score}`} color="primary" />
          <Typography variant="h6">{target}</Typography>
          <TextField
            label="اكتب نفس الجملة هنا"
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

export default GameSpeedTyping;

