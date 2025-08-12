import React from 'react';
import BookingList from '../components/BookingList';

export default function UserDashboard() {
  return (
    <div>
      <h2 style={{ color: '#3730a3', marginBottom: 16 }}>Your Bookings</h2>
      <BookingList />
    </div>
  );
}


