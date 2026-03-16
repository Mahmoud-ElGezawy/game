import { useState } from 'react';
import { Grid, Card, CardActionArea, CardContent, Typography } from '@mui/material';
import GameLayout from '../components/GameLayout.jsx';
import { useDispatch } from 'react-redux';
import { startGame } from '../store/gameSlice.js';
import { playSound } from '../utils/sounds.js';

const COLORS = ['🎈', '🎉', '🎊', '🎈', '🎈', '🎈'];

function GameBalloonPop({ game, onFinish }) {
  const dispatch = useDispatch();
  const [isStarted, setIsStarted] = useState(false);
  const [popped, setPopped] = useState(0);
  const [visible, setVisible] = useState(
    Array.from({ length: 12 }, () => true)
  );

  const handleStart = () => {
    dispatch(startGame({ gameId: game.id, duration: 30 }));
    setIsStarted(true);
    setPopped(0);
    setVisible(Array.from({ length: 12 }, () => true));
  };

  const handlePop = (index) => {
    if (!isStarted) return;
    playSound('clapping');
    const next = popped + 1;
    setPopped(next);
    setVisible((prev) => prev.map((v, i) => (i === index ? false : v)));
    if (next >= 10) {
      onFinish({
        status: 'win',
        finalScore: next,
        details: 'يا سلام! فرّقت كل البالونات.'
      });
    }
  };

  return (
    <GameLayout
      title={game.name}
      description="اضغط بسرعة على أكبر عدد ممكن من البالونات قبل انتهاء الوقت."
      onStart={handleStart}
      onEnd={() =>
        onFinish({
          status: popped >= 6 ? 'win' : 'lose',
          finalScore: popped,
          details: 'انتهى الوقت! هذا عدد البالونات التي فرّقتها.'
        })
      }
      isStarted={isStarted}
    >
      <Typography mb={2}>عدد البالونات التي فرّقتها: {popped}</Typography>
      <Grid container spacing={1}>
        {Array.from({ length: 12 }).map((_, i) =>
          visible[i] ? (
            <Grid item xs={3} key={i}>
              <Card className="balloon-card">
                <CardActionArea onClick={() => handlePop(i)}>
                  <CardContent
                    sx={{
                      minHeight: 64,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '2rem'
                    }}
                  >
                    <Typography className="balloon-emoji">
                      {COLORS[i % COLORS.length]}
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ) : null
        )}
      </Grid>
    </GameLayout>
  );
}

export default GameBalloonPop;

