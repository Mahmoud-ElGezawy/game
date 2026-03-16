import { useSelector, useDispatch } from 'react-redux';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Avatar,
  Chip,
  Stack
} from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import BoltIcon from '@mui/icons-material/Bolt';
import { GAMES_LIST } from '../utils/gamesConfig.js';
import { setActivePlayer } from '../store/playerSlice.js';
import { startGame } from '../store/gameSlice.js';

function DashboardPage() {
  const dispatch = useDispatch();
  const player = useSelector((state) => state.player);

  const filteredGames = GAMES_LIST.filter(
    (g) => !player.age || (player.age >= g.minAge && player.age <= g.maxAge)
  );

  const dailyChallenge = filteredGames[0];

  const handleStart = (gameId) => {
    dispatch(startGame({ gameId, duration: 60 }));
  };

  const handleSwitchPlayer = (which) => {
    dispatch(setActivePlayer(which));
  };

  return (
    <Box mt={2} pb={4}>
      <Stack direction="row" spacing={2} alignItems="center" mb={3}>
        <Avatar
          src={player.activePlayer === 'first' ? player.avatar : player.secondAvatar}
          sx={{ width: 64, height: 64 }}
        />
        <Box>
          <Typography variant="h6">
            مرحبًا،{' '}
            {player.activePlayer === 'first' ? player.name : player.secondName || player.name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            نقاط اللاعب الأول: {player.totalScore}
          </Typography>
          {player.secondName && (
            <Typography variant="body2" color="text.secondary">
              نقاط اللاعب الثاني: {player.secondTotalScore}
            </Typography>
          )}
        </Box>
      </Stack>

      {player.secondName && (
        <Stack direction="row" spacing={1} mb={2}>
          <Chip
            label={`اللاعب الأول: ${player.name}`}
            color={player.activePlayer === 'first' ? 'primary' : 'default'}
            onClick={() => handleSwitchPlayer('first')}
          />
          <Chip
            label={`اللاعب الثاني: ${player.secondName}`}
            color={player.activePlayer === 'second' ? 'primary' : 'default'}
            onClick={() => handleSwitchPlayer('second')}
          />
        </Stack>
      )}

      {dailyChallenge && (
        <Card
          sx={{
            mb: 3,
            background: 'linear-gradient(90deg, #ffcc80, #ffb74d)',
            color: '#4e342e'
          }}
        >
          <CardContent>
            <Stack direction="row" alignItems="center" spacing={1} mb={1}>
              <BoltIcon />
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                تحدي اليوم
              </Typography>
            </Stack>
            <Typography variant="body1" mb={1}>
              جرّب هذه اللعبة اليوم واحصل على نقاط إضافية!
            </Typography>
            <Chip
              icon={<StarIcon />}
              label={dailyChallenge.name}
              color="secondary"
              sx={{ fontWeight: 'bold' }}
            />
          </CardContent>
          <CardActions sx={{ justifyContent: 'flex-end', pr: 2, pb: 2 }}>
            <Button
              variant="contained"
              color="secondary"
              onClick={() => handleStart(dailyChallenge.id)}
            >
              ابدأ التحدي
            </Button>
          </CardActions>
        </Card>
      )}

      <Typography variant="h6" gutterBottom>
        كل الألعاب المناسبة لعمرك
      </Typography>
      <Grid container spacing={2}>
        {filteredGames.map((game) => (
          <Grid item xs={12} sm={6} key={game.id}>
            <Card
              className="game-card-hover"
              sx={{
                borderRadius: 4,
                backgroundColor: '#ffffffcc',
                backdropFilter: 'blur(4px)'
              }}
            >
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {game.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  العمر المناسب: {game.minAge} - {game.maxAge} سنوات
                </Typography>
                <Chip
                  size="small"
                  color="primary"
                  icon={<StarIcon />}
                  label="لعبة تعليمية ممتعة"
                />
              </CardContent>
              <CardActions sx={{ justifyContent: 'flex-end', pr: 2, pb: 2 }}>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={() => handleStart(game.id)}
                >
                  ابدأ اللعب
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default DashboardPage;

