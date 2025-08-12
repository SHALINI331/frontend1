import React from 'react';
import { Link } from 'react-router-dom';
import { Box, Button, Container, Stack, Typography } from '@mui/material';

export default function Home() {
  return (
    <Box>
             <Box sx={{ position: 'relative', borderRadius: 2, overflow: 'hidden', minHeight: 600, display: 'grid', placeItems: 'center', mb: 4 }}>
         <Box sx={{ position: 'absolute', inset: 0, backgroundImage: 'url(https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1600&auto=format&fit=crop)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
         <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(120deg, rgba(0,0,0,0.7), rgba(59,130,246,0.3))' }} />
        <Container sx={{ position: 'relative', textAlign: 'center' }}>
          <Typography variant="h3" sx={{ fontWeight: 800 }}>Find your perfect stay</Typography>
          <Typography sx={{ opacity: 0.9, mt: 1.5 }}>Book handpicked rooms with flexible plans and premium comfort.</Typography>
                     <Stack direction="row" spacing={2} justifyContent="center" sx={{ mt: 3 }}>
             <Button component={Link} to="/rooms" variant="contained">Explore Rooms</Button>
             <Button component={Link} to="/login" variant="outlined" color="secondary">Sign In</Button>
           </Stack>
        </Container>
      </Box>

      
    </Box>
  );
}


