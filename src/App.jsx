import { useSelector, useDispatch } from 'react-redux';
import { Container, Box, Typography, IconButton, Tooltip, Stack } from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import { resetPlayer } from './store/playerSlice.js';
import { resetGameState } from './store/gameSlice.js';
import PlayerSetupPage from './pages/PlayerSetupPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import GameScreenPage from './pages/GameScreenPage.jsx';
import ResultPage from './pages/ResultPage.jsx';
import ScoreboardPage from './pages/ScoreboardPage.jsx';

function App() {
  const dispatch = useDispatch();
  const player = useSelector((state) => state.player);
  const currentGameId = useSelector((state) => state.game.currentGameId);
  const currentGameResult = useSelector((state) => state.game.currentGameResult);

  const hasPlayer = !!player.name && !!player.age;

  const handleLogout = () => {
    dispatch(resetPlayer());
    dispatch(resetGameState());
    localStorage.removeItem('ajmg-root');
  };

  let content;
  if (!hasPlayer) {
    content = <PlayerSetupPage />;
  } else if (currentGameId) {
    content = <GameScreenPage />;
  } else if (currentGameResult) {
    content = <ResultPage />;
  } else {
    content = <DashboardPage />;
  }

  return (
    <Container maxWidth="md">
      <Box py={2}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" mb={1}>
          <Typography
            variant="h4"
            align="center"
            gutterBottom
            sx={{ fontWeight: 'bold', color: 'primary.main' }}
          >
            ألعاب محمد الجيزاوي
          </Typography>
          {hasPlayer && (
            <Tooltip title="تغيير اللاعب / إعادة البدء">
              <IconButton color="secondary" onClick={handleLogout}>
                <RefreshIcon />
              </IconButton>
            </Tooltip>
          )}
        </Stack>
        {content}
        <Box mt={4}>
          <ScoreboardPage />
        </Box>
      </Box>
    </Container>
  );
}

export default App;

