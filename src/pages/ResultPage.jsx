import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Box, Paper, Typography, Button, Stack, Avatar, Zoom } from '@mui/material';
import { resetGameState } from '../store/gameSlice.js';
import { playSound } from '../utils/sounds.js';

function parseWinner(details) {
  if (!details) return null;
  const marker = 'الفائز هو:';
  const idx = details.indexOf(marker);
  if (idx === -1) return null;
  const after = details.slice(idx + marker.length).trim();
  const name = after.split('—')[0].trim();
  return name || null;
}

function ResultPage() {
  const dispatch = useDispatch();
  const result = useSelector((state) => state.game.currentGameResult);
  const score = useSelector((state) => state.game.score);
  const player = useSelector((state) => state.player);

  if (!result) return null;

  const isWin = result.status === 'win';
  const winnerName = parseWinner(result.details);
  const winnerAvatar =
    winnerName && winnerName === player.secondName ? player.secondAvatar || player.avatar : player.avatar;

  useEffect(() => {
    if (isWin) {
      // عند الوصول لصفحة النتيجة في حالة الفوز نشغّل صوت النجاح العام
      playSound('success');
    } else {
      playSound('fail');
    }
  }, [isWin]);

  const handleBack = () => {
    dispatch(resetGameState());
  };

  return (
    <Box mt={2}>
      <Zoom in>
        <Paper
          elevation={6}
          sx={{
            p: 3,
            borderRadius: 4,
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {isWin && (
            <Box className="winner-confetti-overlay">
              <span>🎉</span>
              <span>🎊</span>
              <span>🎉</span>
            </Box>
          )}
          <Stack spacing={2} alignItems="center">
            {winnerName && (
              <Box className="winner-avatar-wrapper">
                <Avatar src={winnerAvatar} sx={{ width: 88, height: 88 }} />
              </Box>
            )}
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
              {isWin ? 'ممتاز! 🎉' : 'حاول مرة أخرى'}
            </Typography>
            {winnerName && (
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                الفائز: {winnerName}
              </Typography>
            )}
            <Typography variant="h6" gutterBottom>
              مجموع نقاط هذه اللعبة: {score}
            </Typography>
            <Typography variant="body1" color="text.secondary" mb={2}>
              {result.details}
            </Typography>
            <Stack direction="row" spacing={2} justifyContent="center">
              <Button variant="contained" color="primary" onClick={handleBack}>
                عودة للوحة الألعاب
              </Button>
            </Stack>
          </Stack>
        </Paper>
      </Zoom>
    </Box>
  );
}

export default ResultPage;

