import { useState } from 'react';
import { Typography } from '@mui/material';
import GameLayout from '../components/GameLayout.jsx';
import { useDispatch } from 'react-redux';
import { startGame } from '../store/gameSlice.js';

// قالب بسيط لباقي الألعاب (10-15 سنة) لتسهيل الإضافة لاحقًا
function GameTemplate({ game, onFinish }) {
  const dispatch = useDispatch();
  const [isStarted, setIsStarted] = useState(false);

  const handleStart = () => {
    dispatch(startGame({ gameId: game.id, duration: 60 }));
    setIsStarted(true);
  };

  return (
    <GameLayout
      title={game.name}
      description="هذه لعبة سيتم تطويرها لاحقًا. يمكنك استخدامها كقالب لإضافة منطقك الخاص."
      onStart={handleStart}
      onEnd={() =>
        onFinish({
          status: 'lose',
          finalScore: 0,
          details: 'هذه لعبة تجريبية حالياً.'
        })
      }
      isStarted={isStarted}
    >
      <Typography>
        استخدم هذا القالب لإضافة أسئلة، ألغاز، أو منطق خاص بهذه اللعبة.
      </Typography>
    </GameLayout>
  );
}

export default GameTemplate;

