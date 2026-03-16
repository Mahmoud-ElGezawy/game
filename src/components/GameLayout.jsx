import { useEffect, useState } from 'react';
import { Box, Typography, Button, Paper, Stack, LinearProgress, Chip } from '@mui/material';
import { useTimer } from '../hooks/useTimer.js';

function GameLayout({ title, description, onStart, onEnd, isStarted, children }) {
  const { timer, isRunning } = useTimer();
  const [hasAutoEnded, setHasAutoEnded] = useState(false);

  const handleEnd = () => {
    if (onEnd) onEnd();
  };

  useEffect(() => {
    if (isStarted && !isRunning && timer === 0 && !hasAutoEnded) {
      setHasAutoEnded(true);
      if (onEnd) onEnd();
    }
  }, [isStarted, isRunning, timer, hasAutoEnded, onEnd]);

  useEffect(() => {
    if (!isStarted) {
      setHasAutoEnded(false);
    }
  }, [isStarted]);

  const progress = timer > 0 ? (timer / 60) * 100 : 0;

  return (
    <Paper elevation={3} sx={{ p: 3, mt: 2, borderRadius: 4 }}>
      <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
        {title}
      </Typography>
      <Typography variant="body1" color="text.secondary" mb={2}>
        {description}
      </Typography>

      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="body1">الوقت المتبقي: {timer} ثانية</Typography>
        <Chip
          label={
            isStarted && isRunning
              ? '🎮 اللعبة تعمل الآن'
              : isStarted
                ? '✅ الجولة انتهت'
                : '⏹ لم تبدأ بعد'
          }
          color={isStarted && isRunning ? 'success' : isStarted ? 'info' : 'default'}
          variant={isStarted && isRunning ? 'filled' : 'outlined'}
          sx={{ fontWeight: 'bold' }}
        />
      </Stack>
      <LinearProgress
        variant="determinate"
        value={progress}
        sx={{ height: 10, borderRadius: 5, mb: 2 }}
      />

      <Stack direction="row" spacing={2} mb={2}>
        {!isStarted && (
          <Button variant="contained" color="primary" onClick={onStart}>
            ابدأ اللعبة
          </Button>
        )}
        {isStarted && (
          <Button variant="outlined" color="secondary" onClick={handleEnd}>
            إنهاء
          </Button>
        )}
      </Stack>

      <Box mt={2}>{children}</Box>
    </Paper>
  );
}

export default GameLayout;

