import { useState } from 'react';
import { Grid, Card, CardContent, TextField, Typography, Button, Stack, Chip } from '@mui/material';
import GameLayout from '../components/GameLayout.jsx';
import { useDispatch } from 'react-redux';
import { startGame, setScore } from '../store/gameSlice.js';
import { playSound } from '../utils/sounds.js';

// شبكة سودوكو مصغرة 4x4 مع حل ثابت بسيط
const SOLUTION = [
  [1, 2, 3, 4],
  [3, 4, 1, 2],
  [2, 1, 4, 3],
  [4, 3, 2, 1]
];

function GameSudokuMini({ game, onFinish }) {
  const dispatch = useDispatch();
  const [isStarted, setIsStarted] = useState(false);
  const [grid, setGrid] = useState(
    SOLUTION.map((row, r) =>
      row.map((val, c) => ({
        value: (r + c) % 2 === 0 ? val : '',
        fixed: (r + c) % 2 === 0
      }))
    )
  );
  const [score, setScoreLocal] = useState(0);

  const handleStart = () => {
    dispatch(startGame({ gameId: game.id, duration: 90 }));
    setIsStarted(true);
    setGrid(
      SOLUTION.map((row, r) =>
        row.map((val, c) => ({
          value: (r + c) % 2 === 0 ? val : '',
          fixed: (r + c) % 2 === 0
        }))
      )
    );
    setScoreLocal(0);
    dispatch(setScore(0));
  };

  const handleChange = (r, c, v) => {
    if (!isStarted || grid[r][c].fixed) return;
    if (v === '' || /^[1-4]$/.test(v)) {
      const copy = grid.map((row) => row.map((cell) => ({ ...cell })));
      copy[r][c].value = v === '' ? '' : Number(v);
      setGrid(copy);
    }
  };

  const handleCheck = () => {
    let correct = true;
    for (let r = 0; r < 4; r += 1) {
      for (let c = 0; c < 4; c += 1) {
        if (grid[r][c].value !== SOLUTION[r][c]) {
          correct = false;
        }
      }
    }
    if (correct) {
      playSound('clapping');
      const next = 20;
      setScoreLocal(next);
      dispatch(setScore(next));
      onFinish({
        status: 'win',
        finalScore: next,
        details: 'أحسنت! أكملت شبكة السودوكو المصغّرة بشكل صحيح.'
      });
    } else {
      onFinish({
        status: 'lose',
        finalScore: score,
        details: 'بعض الخانات خاطئة، حاول مرة أخرى.'
      });
    }
  };

  return (
    <GameLayout
      title={game.name}
      description="املأ شبكة السودوكو 4x4 بالأرقام من 1 إلى 4 بدون تكرار في الصف أو العمود."
      onStart={handleStart}
      onEnd={() =>
        onFinish({
          status: score > 0 ? 'win' : 'lose',
          finalScore: score,
          details: 'انتهى الوقت! هذه نتيجتك في السودوكو المصغّر.'
        })
      }
      isStarted={isStarted}
    >
      <Stack spacing={2}>
        <Chip label={`النقاط: ${score}`} color="primary" />
        <Grid container spacing={1}>
          {grid.map((row, r) =>
            row.map((cell, c) => (
              <Grid item xs={3} key={`${r}-${c}`}>
                <Card>
                  <CardContent>
                    {cell.fixed ? (
                      <Typography align="center" sx={{ fontWeight: 'bold' }}>
                        {cell.value}
                      </Typography>
                    ) : (
                      <TextField
                        value={cell.value}
                        onChange={(e) => handleChange(r, c, e.target.value)}
                        inputProps={{ maxLength: 1, style: { textAlign: 'center' } }}
                      />
                    )}
                  </CardContent>
                </Card>
              </Grid>
            ))
          )}
        </Grid>
        <Button
          variant="contained"
          color="primary"
          onClick={handleCheck}
          disabled={!isStarted}
        >
          تحقق من الحل
        </Button>
      </Stack>
    </GameLayout>
  );
}

export default GameSudokuMini;

