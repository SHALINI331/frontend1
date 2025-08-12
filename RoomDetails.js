import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getRoomById } from '../utils/api';
import BookingForm from '../components/BookingForm';
import { useAuth } from '../context/AuthContext';
import { Box, Grid, Typography, Button, Container, Paper, Chip } from '@mui/material';

export default function RoomDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getRoomById(id)
      .then(setRoom)
      .catch(() => setError('Could not load room'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="loading">Loading room...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!room) return <div className="error">Room not found</div>;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Grid container spacing={4}>
        <Grid item xs={12} md={7}>
          <Paper sx={{ borderRadius: 3, overflow: 'hidden', boxShadow: 3 }}>
            <Box 
              sx={{ 
                height: 400, 
                backgroundImage: `url(${room.imageUrl || 'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1600&auto=format&fit=crop'})`, 
                backgroundSize: 'cover', 
                backgroundPosition: 'center',
                position: 'relative'
              }} 
            />
          </Paper>
          
          <Box sx={{ mt: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
              <Typography variant="h4" sx={{ fontWeight: 700 }}>
                Room #{room.roomNumber}
              </Typography>
              <Chip 
                label={room.available ? 'Available' : 'Booked'} 
                color={room.available ? 'success' : 'error'}
                sx={{ fontWeight: 600 }}
              />
            </Box>
            
            <Typography variant="h6" color="primary.main" sx={{ mb: 2 }}>
              {room.roomType} • Capacity {room.capacity} people
            </Typography>
            
            {room.description && (
              <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                {room.description}
              </Typography>
            )}
            
            <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main' }}>
              ₹{room.price} / night
            </Typography>
          </Box>
        </Grid>
        
        <Grid item xs={12} md={5}>
          <Paper sx={{ p: 4, borderRadius: 3, boxShadow: 3, height: 'fit-content' }}>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
              Book this Room
            </Typography>
            
            {!currentUser ? (
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="body1" sx={{ mb: 2, color: 'text.secondary' }}>
                  Please sign in to book this room.
                </Typography>
                <Button 
                  variant="contained" 
                  size="large"
                  onClick={() => navigate('/login')}
                  sx={{
                    borderRadius: '25px',
                    textTransform: 'none',
                    fontWeight: 600,
                    px: 4,
                    py: 1.5,
                    background: 'linear-gradient(45deg, #3b82f6, #60a5fa)',
                    '&:hover': {
                      background: 'linear-gradient(45deg, #2563eb, #3b82f6)'
                    }
                  }}
                >
                  Sign In to Book
                </Button>
              </Box>
            ) : (
              <BookingForm room={room} />
            )}
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}


