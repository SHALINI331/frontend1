import React, { useState } from 'react';
import { createBooking } from '../utils/api';

export default function BookingForm({ room, onClose }) {
    const [guestName, setGuestName] = useState('');
    const [guestEmail, setGuestEmail] = useState('');
    const [checkInDate, setCheckInDate] = useState('');
    const [checkOutDate, setCheckOutDate] = useState('');
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState(null);

    const validate = () => {
        const errs = {};
        if (!guestName.trim()) errs.name = 'Name is required';
        if (!guestEmail.trim()) errs.email = 'Email is required';
        else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(guestEmail)) errs.email = 'Invalid email format';
        if (!checkInDate) errs.checkIn = 'Check-in is required';
        if (!checkOutDate) errs.checkOut = 'Check-out is required';
        else if (checkInDate && checkOutDate && checkOutDate <= checkInDate)
            errs.dateOrder = 'Check-out date must be after check-in';
        return errs;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage(null);
        const errs = validate();
        setErrors(errs);
        if (Object.keys(errs).length > 0) return;

        try {
            await createBooking({
                guestName,
                guestEmail,
                checkInDate,
                checkOutDate,
                roomId: room && (room.roomId || room.id),
            });
            setMessage('Booking created successfully');
            setGuestName('');
            setGuestEmail('');
            setCheckInDate('');
            setCheckOutDate('');
        } catch (err) {
            setMessage(err.message || 'Booking failed due to backend');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="booking-form">
            <div>
                <label htmlFor="guestName">Guest Name</label>
                <input
                    id="guestName"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Enter your name"
                />
                {errors.name && <div className="form-error">{errors.name}</div>}
            </div>
            <div>
                <label htmlFor="guestEmail">Guest Email</label>
                <input
                    id="guestEmail"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    placeholder="you@email.com"
                />
                {errors.email && <div className="form-error">{errors.email}</div>}
            </div>
            <div>
                <label htmlFor="checkInDate">Check-In</label>
                <input
                    id="checkInDate"
                    type="date"
                    value={checkInDate}
                    onChange={(e) => setCheckInDate(e.target.value)}
                />
                {errors.checkIn && <div className="form-error">{errors.checkIn}</div>}
            </div>
            <div>
                <label htmlFor="checkOutDate">Check-Out</label>
                <input
                    id="checkOutDate"
                    type="date"
                    value={checkOutDate}
                    onChange={(e) => setCheckOutDate(e.target.value)}
                />
                {errors.checkOut && <div className="form-error">{errors.checkOut}</div>}
                {errors.dateOrder && <div className="form-error">{errors.dateOrder}</div>}
            </div>
            <div className="booking-form-actions">
                <button type="submit" className="booking-form-submit">Create Booking</button>
                <button type="button" onClick={onClose} className="booking-form-close">Close</button>
            </div>
            {message && (
                <div className={message.includes('success') ? 'success' : 'form-error'} style={{ marginTop: '1rem' }}>{message}</div>
            )}
        </form>
    );
}
   