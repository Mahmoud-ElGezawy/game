import { useState } from 'react';
import { useDispatch } from 'react-redux';
import {
  Box,
  TextField,
  Button,
  Typography,
  Stack,
  Avatar,
  Paper,
  FormControlLabel,
  Switch
} from '@mui/material';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import UploadIcon from '@mui/icons-material/Upload';
import { setPlayer } from '../store/playerSlice.js';

const defaultAvatar =
  'https://api.dicebear.com/9.x/big-ears/svg?seed=child&backgroundColor=ffcc80';

function PlayerSetupPage() {
  const dispatch = useDispatch();
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [avatar, setAvatar] = useState(defaultAvatar);
  const [isTwoPlayers, setIsTwoPlayers] = useState(false);
  const [secondName, setSecondName] = useState('');
  const [secondAge, setSecondAge] = useState('');
  const [secondAvatar, setSecondAvatar] = useState(defaultAvatar);

  const handleUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      setAvatar(e.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSecondUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      setSecondAvatar(e.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      const video = document.createElement('video');
      video.srcObject = stream;
      await video.play();
      const canvas = document.createElement('canvas');
      canvas.width = 320;
      canvas.height = 240;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/png');
      setAvatar(dataUrl);
      stream.getTracks().forEach((t) => t.stop());
    } catch {
      // ignore camera errors
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const numericAge = Number(age);
    if (!name || !numericAge) return;

    let secondNumericAge = null;
    if (isTwoPlayers && secondName && secondAge) {
      secondNumericAge = Number(secondAge);
    }
    const player = {
      name,
      age: numericAge,
      avatar,
      totalScore: 0,
      secondName: isTwoPlayers ? secondName : '',
      secondAge: isTwoPlayers ? secondNumericAge : null,
      secondAvatar: isTwoPlayers ? secondAvatar : ''
    };
    dispatch(setPlayer(player));
  };

  return (
    <Paper
      elevation={4}
      sx={{
        p: { xs: 2, sm: 3 },
        mt: 2,
        borderRadius: 4,
        background:
          'linear-gradient(145deg, rgba(255,236,179,0.9), rgba(179,229,252,0.9))'
      }}
    >
      <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
        من هو اللاعب؟
      </Typography>
      <Typography variant="body1" color="text.secondary" gutterBottom>
        ادخل اسمك وعمرك واختر صورتك لبدء اللعب.
      </Typography>
      <Box component="form" onSubmit={handleSubmit} mt={2}>
        <Stack spacing={3}>
          <FormControlLabel
            control={
              <Switch
                checked={isTwoPlayers}
                onChange={(e) => setIsTwoPlayers(e.target.checked)}
                color="primary"
              />
            }
            label="وضع لاعبان يتنافسـان"
            sx={{ alignSelf: 'flex-start' }}
          />
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar src={avatar} sx={{ width: 72, height: 72 }} />
            <Stack direction="row" spacing={1}>
              <Button
                variant="contained"
                color="primary"
                startIcon={<PhotoCameraIcon />}
                onClick={handleCamera}
              >
                التقط صورة
              </Button>
              <Button
                component="label"
                variant="outlined"
                color="secondary"
                startIcon={<UploadIcon />}
              >
                رفع صورة
                <input hidden type="file" accept="image/*" onChange={handleUpload} />
              </Button>
            </Stack>
          </Stack>
          <TextField
            label="الاسم"
            value={name}
            onChange={(e) => setName(e.target.value)}
            fullWidth
            required
          />
          <TextField
            label="العمر"
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            fullWidth
            required
            inputProps={{ min: 3, max: 15 }}
          />

          {isTwoPlayers && (
            <Stack spacing={2}>
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                بيانات اللاعب الثاني
              </Typography>
              <Stack direction="row" spacing={2} alignItems="center">
                <Avatar src={secondAvatar} sx={{ width: 56, height: 56 }} />
                <Button component="label" variant="outlined" color="secondary" startIcon={<UploadIcon />}>
                  رفع صورة
                  <input hidden type="file" accept="image/*" onChange={handleSecondUpload} />
                </Button>
              </Stack>
              <TextField
                label="اسم اللاعب الثاني"
                value={secondName}
                onChange={(e) => setSecondName(e.target.value)}
                fullWidth
                required
              />
              <TextField
                label="عمر اللاعب الثاني"
                type="number"
                value={secondAge}
                onChange={(e) => setSecondAge(e.target.value)}
                fullWidth
                required
                inputProps={{ min: 3, max: 15 }}
              />
            </Stack>
          )}
          <Button
            type="submit"
            variant="contained"
            color="primary"
            size="large"
            sx={{ mt: 1 }}
            fullWidth
          >
            ابدأ المنصة
          </Button>
        </Stack>
      </Box>
    </Paper>
  );
}

export default PlayerSetupPage;

