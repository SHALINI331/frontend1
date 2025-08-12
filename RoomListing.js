import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getRooms } from '../utils/api';
import { Card, CardActions, CardContent, CardMedia, Typography, Button, Grid, FormControlLabel, Checkbox, Box, Chip, Container } from '@mui/material';
import { Refresh } from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';

export default function RoomListing() {
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showAvailableOnly, setShowAvailableOnly] = useState(false);
    const { currentUser } = useAuth();
    const navigate = useNavigate();

    const fetchRooms = async () => {
        setLoading(true);
        try {
            const { data } = await getRooms(showAvailableOnly);
            setRooms(data);
        } catch (err) {
            setError('Could not load rooms');
        } finally {
            setLoading(false);
        }
    };

    const handleRefresh = () => {
        fetchRooms();
    };

    // Listen for storage changes to refresh rooms when admin adds new ones
    useEffect(() => {
        const handleStorageChange = (e) => {
            if (e.key === 'hotel_app_rooms') {
                fetchRooms();
            }
        };

        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);

    useEffect(() => {
        fetchRooms();
        // eslint-disable-next-line
    }, [showAvailableOnly]);

    if (loading) return <div className="loading">Loading rooms...</div>;
    if (error) return <div className="error">{error}</div>;

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <FormControlLabel 
                    control={
                        <Checkbox 
                            checked={showAvailableOnly} 
                            onChange={() => setShowAvailableOnly(!showAvailableOnly)}
                            sx={{ color: 'primary.main' }}
                        />
                    } 
                    label="Show available only" 
                />
                <Button
                    variant="outlined"
                    startIcon={<Refresh />}
                    onClick={handleRefresh}
                    sx={{ borderRadius: '20px', textTransform: 'none' }}
                >
                    Refresh Rooms
                </Button>
            </Box>
            
            <Grid container spacing={2}>
                {rooms.map(room => (
                    <Grid item key={room.roomId} xs={12} sm={6} md={3}>
                        <Card sx={{ 
                            height: '400px', // Fixed height for all cards
                            display: 'flex', 
                            flexDirection: 'column',
                            transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
                            '&:hover': {
                                transform: 'translateY(-4px)',
                                boxShadow: '0 8px 25px rgba(0,0,0,0.3)'
                            }
                        }}>
                            <CardMedia 
                                component="img" 
                                height="180" 
                                image={room.imageUrl || 'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1600&auto=format&fit=crop'} 
                                alt={room.roomType}
                                sx={{ objectFit: 'cover' }}
                            />
                            <CardContent sx={{ flexGrow: 1, p: 1.5, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 0.5 }}>
                                    <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '0.9rem' }}>
                                        Room #{room.roomNumber}
                                    </Typography>
                                    <Chip 
                                        label={room.available ? 'Available' : 'Booked'} 
                                        color={room.available ? 'success' : 'error'}
                                        size="small"
                                        sx={{ fontSize: '0.65rem' }}
                                    />
                                </Box>
                                <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5, fontSize: '0.8rem' }}>
                                    {room.roomType} • Capacity {room.capacity}
                                </Typography>
                                <Typography 
                                    variant="body2" 
                                    color="text.secondary" 
                                    sx={{ 
                                        mb: 1.5, 
                                        fontSize: '0.75rem', 
                                        lineHeight: 1.3,
                                        flexGrow: 1,
                                        display: '-webkit-box',
                                        WebkitLineClamp: 2,
                                        WebkitBoxOrient: 'vertical',
                                        overflow: 'hidden',
                                        minHeight: '2.6em' // Fixed height for description
                                    }}
                                >
                                    {room.description}
                                </Typography>
                                <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main', fontSize: '1rem' }}>
                                    ₹{room.price} / night
                                </Typography>
                            </CardContent>
                            <CardActions sx={{ p: 1.5, pt: 0, gap: 0.5 }}>
                                <Button 
                                    component={Link} 
                                    to={`/rooms/${room.roomId}`} 
                                    size="small"
                                    variant="outlined"
                                    sx={{ 
                                        flex: 1,
                                        borderRadius: '15px',
                                        textTransform: 'none',
                                        fontWeight: 600,
                                        fontSize: '0.75rem',
                                        py: 0.5
                                    }}
                                >
                                    Details
                                </Button>
                                <Button
                                    size="small"
                                    variant="contained"
                                    disabled={!room.available}
                                    data-testid={`book-btn-${room.roomId}`}
                                    onClick={() => {
                                        if (!currentUser) {
                                            navigate('/login');
                                        } else {
                                            navigate(`/rooms/${room.roomId}`);
                                        }
                                    }}
                                    sx={{ 
                                        flex: 1,
                                        borderRadius: '15px',
                                        textTransform: 'none',
                                        fontWeight: 600,
                                        fontSize: '0.75rem',
                                        py: 0.5,
                                        background: 'linear-gradient(45deg, #3b82f6, #60a5fa)',
                                        '&:hover': {
                                            background: 'linear-gradient(45deg, #2563eb, #3b82f6)'
                                        }
                                    }}
                                >
                                    Book Now
                                </Button>
                            </CardActions>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Container>
    );
}
