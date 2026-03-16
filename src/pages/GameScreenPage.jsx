import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Box, Stack, Avatar, Typography, Paper, Button } from '@mui/material';
import { findGameById } from '../utils/gamesConfig.js';
import { endGame, setScore, resetGameState } from '../store/gameSlice.js';
import { addToTotalScore, setActivePlayer } from '../store/playerSlice.js';
import GameFindDifferent from '../games/GameFindDifferent.jsx';
import GameMemoryCards from '../games/GameMemoryCards.jsx';
import GameColorMatch from '../games/GameColorMatch.jsx';
import GameShapeMatch from '../games/GameShapeMatch.jsx';
import GameTapAnimal from '../games/GameTapAnimal.jsx';
import GameTemplate from '../games/GameTemplate.jsx';
import GameMathQuiz from '../games/GameMathQuiz.jsx';
import GameLettersEn from '../games/GameLettersEn.jsx';
import GameNumbersTap from '../games/GameNumbersTap.jsx';
import GameBalloonPop from '../games/GameBalloonPop.jsx';
import GameWordPuzzle from '../games/GameWordPuzzle.jsx';
import GamePatternRecognition from '../games/GamePatternRecognition.jsx';
import GameMemorySequence from '../games/GameMemorySequence.jsx';
import GameWordScramble from '../games/GameWordScramble.jsx';
import GameQuickCalc from '../games/GameQuickCalc.jsx';
import GameHiddenObject from '../games/GameHiddenObject.jsx';
import GameLogicPuzzle from '../games/GameLogicPuzzle.jsx';
import GameGeoQuestion from '../games/GameGeoQuestion.jsx';
import GameHistoryQuestion from '../games/GameHistoryQuestion.jsx';
import GameSpeedTyping from '../games/GameSpeedTyping.jsx';
import GameSudokuMini from '../games/GameSudokuMini.jsx';
import GameMazeEscape from '../games/GameMazeEscape.jsx';
import GamePatternComplete from '../games/GamePatternComplete.jsx';
import GameImagePuzzle from '../games/GameImagePuzzle.jsx';
import GameGuessObject from '../games/GameGuessObject.jsx';
import GameNumberOrder from '../games/GameNumberOrder.jsx';
import GameMemoryGrid from '../games/GameMemoryGrid.jsx';
import GameReactionTest from '../games/GameReactionTest.jsx';
import GameTriviaChallenge from '../games/GameTriviaChallenge.jsx';

const componentsMap = {
  GameFindDifferent,
  GameMemoryCards,
  GameColorMatch,
  GameShapeMatch,
  GameTapAnimal,
  GameLettersEn,
  GameNumbersTap,
  GameBalloonPop,
  GameMathQuiz,
  GameWordPuzzle,
  GamePatternRecognition,
  GameMemorySequence,
  GameWordScramble,
  GameQuickCalc,
  GameHiddenObject,
  GameLogicPuzzle,
  GameGeoQuestion,
  GameHistoryQuestion,
  GameSpeedTyping,
  GameSudokuMini,
  GameMazeEscape,
  GamePatternComplete,
  GameImagePuzzle,
  GameGuessObject,
  GameNumberOrder,
  GameMemoryGrid,
  GameReactionTest,
  GameTriviaChallenge,
  GameTemplate
};

function GameScreenPage() {
  const dispatch = useDispatch();
  const currentGameId = useSelector((state) => state.game.currentGameId);
  const score = useSelector((state) => state.game.score);
  const player = useSelector((state) => state.player);
  const game = findGameById(currentGameId);
  const [firstRound, setFirstRound] = useState(null);

  if (!game) return null;

  const GameComponent = componentsMap[game.component] || GameTemplate;

  const handleBackToDashboard = () => {
    setFirstRound(null);
    dispatch(resetGameState());
  };

  const handleFinish = (result) => {
    const { status, finalScore } = result;
    dispatch(setScore(finalScore));
    dispatch(addToTotalScore(finalScore));

    // وضع لاعبان: جولتان في نفس اللعبة قبل الخروج لنتيجة نهائية
    if (player.secondName) {
      // إذا كانت هذه أول جولة في اللعبة الحالية نحفظ نتيجة اللاعب الأول/الحالي فقط
      if (!firstRound) {
        setFirstRound({
          playerKey: player.activePlayer,
          name: player.activePlayer === 'first' ? player.name : player.secondName,
          score: finalScore,
          status
        });

        // تبديل الدور إلى اللاعب الآخر داخل نفس شاشة اللعبة
        if (player.activePlayer === 'first') {
          dispatch(setActivePlayer('second'));
        } else {
          dispatch(setActivePlayer('first'));
        }
        return; // لا نخرج إلى شاشة النتيجة بعد الجولة الأولى
      }

      // جولة اللاعب الثاني: نحسب الفائز بين اللاعبَين ثم نُنهي اللعبة
      const secondPlayerName =
        player.activePlayer === 'first' ? player.name : player.secondName || player.name;

      let winnerText = 'تعادل بين اللاعبين';
      let finalStatus = 'lose';
      if (firstRound.score > finalScore) {
        winnerText = `الفائز هو: ${firstRound.name}`;
        finalStatus = 'win';
      } else if (finalScore > firstRound.score) {
        winnerText = `الفائز هو: ${secondPlayerName}`;
        finalStatus = 'win';
      }

      const detailsCombined = `${winnerText} — نتيجة اللاعب الأول: ${firstRound.score}، نتيجة اللاعب الثاني: ${finalScore}.`;

      dispatch(
        endGame({
          status: finalStatus,
          details: detailsCombined
        })
      );

      return;
    }

    // وضع لاعب واحد فقط: السلوك العادي
    dispatch(endGame({ status, details: result.details || '' }));
  };

  return (
    <Box>
      <Paper
        elevation={2}
        sx={{
          p: 2,
          mt: 1,
          borderRadius: 3,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          mb: 1
        }}
      >
        <Stack direction="row" spacing={1} alignItems="center">
          <Avatar
            src={player.activePlayer === 'first' ? player.avatar : player.secondAvatar}
            sx={{ width: 48, height: 48 }}
          />
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
              {player.activePlayer === 'first'
                ? player.name
                : player.secondName || player.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              نقاط هذه اللعبة حتى الآن: {score}
            </Typography>
            {player.secondName && firstRound && (
              <Typography variant="caption" color="text.secondary">
                انتهى دور {firstRound.name}، الآن دور اللاعب الآخر في نفس اللعبة.
              </Typography>
            )}
          </Box>
        </Stack>
        <Button variant="text" color="secondary" size="small" onClick={handleBackToDashboard}>
          عودة للوحة الألعاب
        </Button>
      </Paper>
      <GameComponent game={game} onFinish={handleFinish} initialScore={score} />
    </Box>
  );
}

export default GameScreenPage;

