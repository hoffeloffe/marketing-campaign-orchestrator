import { Box, LinearProgress, Typography } from '@mui/material';

export const LoadingState = ({ label = 'Loading...' }) => (
  <Box sx={{ width: '100%', mt: 4, textAlign: 'center' }}>
    <LinearProgress />
    <Typography sx={{ mt: 2 }} color="text.secondary">{label}</Typography>
  </Box>
);
