import { useSelector } from 'react-redux';
import { Box, Typography, Paper, List, ListItem, ListItemText } from '@mui/material';

function ScoreboardPage() {
  const player = useSelector((state) => state.player);
  const gameResults = useSelector((state) => state.game.gameResults);

  if (!player.name || !gameResults.length) return null;

  return (
    <Paper elevation={2} sx={{ p: 2, borderRadius: 3 }}>
      <Typography variant="h6" gutterBottom>
        لوحة النتائج
      </Typography>
      <Typography variant="body2" color="text.secondary" gutterBottom>
        مجموع نقاطك: {player.totalScore}
      </Typography>
      <Box maxHeight={200} sx={{ overflowY: 'auto' }}>
        <List dense>
          {gameResults.map((r) => (
            <ListItem key={r.id} divider>
              <ListItemText
                primary={`لعبة: ${r.gameId} - نقاط: ${r.score}`}
                secondary={new Date(r.createdAt).toLocaleString('ar-EG')}
              />
            </ListItem>
          ))}
        </List>
      </Box>
    </Paper>
  );
}

export default ScoreboardPage;

