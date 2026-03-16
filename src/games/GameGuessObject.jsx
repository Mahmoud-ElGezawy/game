import { useState } from 'react';
import { Box, Typography, TextField, Button, Stack, Chip } from '@mui/material';
import GameLayout from '../components/GameLayout.jsx';
import { useDispatch } from 'react-redux';
import { startGame, setScore } from '../store/gameSlice.js';
import { playSound } from '../utils/sounds.js';

const OBJECTS = [
  { clue: 'شيء نقرأه ونتعلم منه.', answer: 'كتاب' },
  { clue: 'نركله بأقدامنا في الملعب.', answer: 'كرة' },
  { clue: 'شيء نكتب به على الورق.', answer: 'قلم' },
  { clue: 'شيء نلبسه في أقدامنا عند الخروج.', answer: 'حذاء' },
  { clue: 'شيء نستخدمه لنرى الوقت.', answer: 'ساعة' },
  { clue: 'شيء نضع فيه الطعام في المطبخ.', answer: 'ثلاجة' },
  { clue: 'شيء ينير الغرفة عند الظلام.', answer: 'مصباح' },
  { clue: 'نستخدمه للاستحمام وتنظيف الجسم.', answer: 'صابون' },
  { clue: 'شيء نلقيه في سلة المهملات.', answer: 'قمامة' },
  { clue: 'شيء نستخدمه لنسمع الموسيقى.', answer: 'سماعات' },
  { clue: 'شيء نكتبه على السبورة.', answer: 'طباشير' },
  { clue: 'شيء نأكله في الصباح مع الحليب.', answer: 'كورنفلكس' },
  { clue: 'شيء نغلق به الباب.', answer: 'مفتاح' },
  { clue: 'شيء ينقلنا من مكان لآخر في الشارع.', answer: 'سيارة' },
  { clue: 'شيء نضعه على الرأس عند البرد.', answer: 'قبعة' }
];

const randomObject = () => OBJECTS[Math.floor(Math.random() * OBJECTS.length)];

function GameGuessObject({ game, onFinish }) {
  const dispatch = useDispatch();
  const [isStarted, setIsStarted] = useState(false);
  const [current, setCurrent] = useState(randomObject());
  const [input, setInput] = useState('');
  const [score, setScoreLocal] = useState(0);

  const handleStart = () => {
    playSound('click');
    dispatch(startGame({ gameId: game.id, duration: 60 }));
    setIsStarted(true);
    setCurrent(randomObject());
    setInput('');
    setScoreLocal(0);
    dispatch(setScore(0));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isStarted) return;
    if (input.trim() === current.answer) {
      playSound('clapping');
      const next = score + 5;
      setScoreLocal(next);
      dispatch(setScore(next));
      if (next >= 15) {
        onFinish({
          status: 'win',
          finalScore: next,
          details: 'أحسنت! خمّنت الأشياء بشكل صحيح.'
        });
      } else {
        setCurrent(randomObject());
        setInput('');
      }
    } else {
      playSound('click');
      onFinish({
        status: 'lose',
        finalScore: score,
        details: 'تخمين غير صحيح، حاول شيء آخر.'
      });
    }
  };

  return (
    <GameLayout
      title={game.name}
      description="اقرأ الوصف القصير وحاول أن تخمن ما هو الشيء."
      onStart={handleStart}
      onEnd={() =>
        onFinish({
          status: score >= 10 ? 'win' : 'lose',
          finalScore: score,
          details: 'انتهى الوقت! هذه نتيجتك في التخمين.'
        })
      }
      isStarted={isStarted}
    >
      <Box component="form" onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <Chip label={`النقاط: ${score}`} color="primary" />
          <Typography>{current.clue}</Typography>
          <TextField
            label="ما هو الشيء؟"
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

export default GameGuessObject;

