import { useState, useEffect } from 'react';
import { Grid, Card, CardActionArea, CardContent, Typography } from '@mui/material';
import GameLayout from '../components/GameLayout.jsx';
import { useDispatch } from 'react-redux';
import { startGame } from '../store/gameSlice.js';

const symbols = ['🐶', '🐱', '🐰', '🦊', '🐸', '🐼'];

function shuffle(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

function GameMemoryCards({ game, onFinish }) {
  const dispatch = useDispatch();
  const [isStarted, setIsStarted] = useState(false);
  const [cards, setCards] = useState([]);
  const [opened, setOpened] = useState([]);
  const [matched, setMatched] = useState([]);

  useEffect(() => {
    const base = shuffle(symbols).slice(0, 4);
    const deck = shuffle(
      base.flatMap((s, idx) => [
        { id: `${idx}-a`, symbol: s },
        { id: `${idx}-b`, symbol: s }
      ])
    );
    setCards(deck);
  }, []);

  useEffect(() => {
    if (matched.length && matched.length === cards.length) {
      onFinish({
        status: 'win',
        finalScore: 15,
        details: 'رائع! حافظت على تركيزك وأتممت كل الأزواج.'
      });
    }
  }, [matched, cards.length, onFinish]);

  const handleStart = () => {
    dispatch(startGame({ gameId: game.id, duration: 45 }));
    setIsStarted(true);
  };

  const handleCardClick = (card) => {
    if (!isStarted) return;
    if (opened.find((c) => c.id === card.id) || matched.includes(card.id)) return;
    const newOpened = [...opened, card];
    setOpened(newOpened);
    if (newOpened.length === 2) {
      const [a, b] = newOpened;
      if (a.symbol === b.symbol) {
        setMatched([...matched, a.id, b.id]);
      }
      setTimeout(() => setOpened([]), 600);
    }
  };

  return (
    <GameLayout
      title={game.name}
      description="اقلب بطاقتين متشابهتين لتكوين زوج قبل انتهاء الوقت."
      onStart={handleStart}
      onEnd={() =>
        onFinish({
          status: 'lose',
          finalScore: matched.length / 2,
          details: 'لم تنتهِ من كل الأزواج في الوقت المحدد.'
        })
      }
      isStarted={isStarted}
    >
      <Grid container spacing={2}>
        {cards.map((card) => {
          const isOpen = opened.some((c) => c.id === card.id) || matched.includes(card.id);
          return (
            <Grid item xs={3} key={card.id}>
              <Card>
                <CardActionArea onClick={() => handleCardClick(card)}>
                  <CardContent
                    sx={{
                      minHeight: 72,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '2rem'
                    }}
                  >
                    <Typography>{isOpen ? card.symbol : '❓'}</Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </GameLayout>
  );
}

export default GameMemoryCards;

