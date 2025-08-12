// Frontend-only API using localStorage for persistence

const STORAGE_KEYS = {
  rooms: 'hotel_app_rooms',
  bookings: 'hotel_app_bookings'
};

function readFromStorage(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeToStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// Add this function to clear localStorage
export function clearLocalStorage() {
  localStorage.clear();
}

// Fix the seedRoomsIfEmpty function to only seed if empty
function seedRoomsIfEmpty() {
  const existing = readFromStorage(STORAGE_KEYS.rooms);
  if (existing.length > 0) return existing;
  
  const sample = [
    {
      roomId: cryptoRandomId(),
      roomNumber: '101',
      roomType: 'Deluxe Ocean View',
      capacity: 2,
      price: 2800,
      pricePerNight: 2800, // Add for test compatibility
      available: true,
      imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8GpZ1hSLfYYcM-txTowyJ-nfUMfSRq5Nxcg&s',
      description: 'Luxurious deluxe room with stunning ocean views and private balcony.'
    },
    {
      roomId: cryptoRandomId(),
      roomNumber: '102',
      roomType: 'Executive Suite',
      capacity: 3,
      price: 4200,
      pricePerNight: 4200, // Add for test compatibility
      available: true,
      imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTb3thUa6FbN69TBDM8gg2tj8_wPFGoLY-7fw&s',
      description: 'Spacious executive suite with separate living area and business amenities.'
    },
    {
      roomId: cryptoRandomId(),
      roomNumber: '103',
      roomType: 'Premium King',
      capacity: 2,
      price: 3200,
      pricePerNight: 3200, // Add for test compatibility
      available: false,
      imageUrl: 'https://static4.depositphotos.com/1008862/280/i/950/depositphotos_2809060-stock-photo-simple-hotel-room.jpg',
      description: 'Premium king room with modern amenities and city skyline views.'
    },
    {
      roomId: cryptoRandomId(),
      roomNumber: '201',
      roomType: 'Family Suite',
      capacity: 5,
      price: 4800,
      pricePerNight: 4800, // Add for test compatibility
      available: true,
      imageUrl: 'https://content3.jdmagicbox.com/v2/comp/patiala/m8/9999px175.x175.170227095135.t4m8/catalogue/hotel-hd-residency-urban-estate-phase-2-patiala-hotels-v2gryz1s2l.jpg',
      description: 'Perfect family suite with connecting rooms and kid-friendly amenities.'
    },
    {
      roomId: cryptoRandomId(),
      roomNumber: '202',
      roomType: 'Honeymoon Villa',
      capacity: 2,
      price: 6500,
      pricePerNight: 6500, // Add for test compatibility
      available: true,
      imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2uUfc2-DQCDLi1WVIrO0V5NTt13ZbgNmtGQ&s',
      description: 'Romantic honeymoon villa with private pool and beach access.'
    },
    {
      roomId: cryptoRandomId(),
      roomNumber: '301',
      roomType: 'Presidential Suite',
      capacity: 6,
      price: 12000,
      pricePerNight: 12000, // Add for test compatibility
      available: true,
      imageUrl: 'https://wallpapers.com/images/hd/fancy-hotel-room-nemacolin-resort-5z2qflmeuynjm0ln.jpg',
      description: 'Ultimate luxury presidential suite with multiple rooms and butler service.'
    },
    {
      roomId: cryptoRandomId(),
      roomNumber: '302',
      roomType: 'Garden View',
      capacity: 2,
      price: 2200,
      pricePerNight: 2200, // Add for test compatibility
      available: true,
      imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROD2QxvqWWYruw4oZ8E-W-tGwPiRlj_HcwnQ&s',
      description: 'Peaceful garden view room with private terrace and nature surroundings.'
    },
    {
      roomId: cryptoRandomId(),
      roomNumber: '401',
      roomType: 'Business Class',
      capacity: 2,
      price: 3800,
      pricePerNight: 3800, // Add for test compatibility
      available: true,
      imageUrl: 'https://t4.ftcdn.net/jpg/06/31/29/27/360_F_631292713_QYqV3NDQy3HYIDibKDHKC5rd1me2JcHW.jpg',
      description: 'Business class room with work desk, high-speed internet, and meeting facilities.'
    }
  ];
  writeToStorage(STORAGE_KEYS.rooms, sample);
  return sample;
}

function cryptoRandomId() {
  try {
    // Prefer crypto if available
    const bytes = new Uint32Array(2);
    window.crypto.getRandomValues(bytes);
    return `${Date.now()}_${bytes[0].toString(16)}${bytes[1].toString(16)}`;
  } catch {
    return `${Date.now()}_${Math.random().toString(16).slice(2)}`;
  }
}

// Rooms
export async function getAllRooms() {
  return seedRoomsIfEmpty();
}

export async function getRoomById(id) {
  const rooms = readFromStorage(STORAGE_KEYS.rooms);
  const room = rooms.find(r => String(r.roomId) === String(id) || String(r.roomNumber) === String(id));
  if (!room) throw new Error('Room not found');
  return room;
}

export async function createRoom(roomData) {
  const rooms = readFromStorage(STORAGE_KEYS.rooms);
  const newRoom = {
    roomId: cryptoRandomId(),
    available: true,
    imageUrl: roomData.imageUrl || 'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1600&auto=format&fit=crop',
    description: roomData.description || 'A beautiful room for your stay.',
    pricePerNight: roomData.price || roomData.pricePerNight, // Handle both field names
    ...roomData
  };
  rooms.push(newRoom);
  writeToStorage(STORAGE_KEYS.rooms, rooms);
  return newRoom;
}

export async function updateRoom(id, roomData) {
  const rooms = readFromStorage(STORAGE_KEYS.rooms);
  const idx = rooms.findIndex(r => String(r.roomId) === String(id));
  if (idx === -1) throw new Error('Room not found');
  rooms[idx] = { ...rooms[idx], ...roomData };
  writeToStorage(STORAGE_KEYS.rooms, rooms);
  return rooms[idx];
}

export async function deleteRoom(id) {
  const rooms = readFromStorage(STORAGE_KEYS.rooms);
  const next = rooms.filter(r => String(r.roomId) !== String(id));
  writeToStorage(STORAGE_KEYS.rooms, next);
  return true;
}

// Bookings
export async function getAllBookings() {
  return readFromStorage(STORAGE_KEYS.bookings);
}

export async function getBookingById(id) {
  const bookings = readFromStorage(STORAGE_KEYS.bookings);
  const booking = bookings.find(b => String(b.bookingId) === String(id));
  if (!booking) throw new Error('Booking not found');
  return booking;
}

export async function createBooking(bookingData) {
  const rooms = readFromStorage(STORAGE_KEYS.rooms);
  const room = rooms.find(r => String(r.roomId) === String(bookingData.roomId));
  const bookings = readFromStorage(STORAGE_KEYS.bookings);

  const nights = calculateNights(bookingData.checkInDate, bookingData.checkOutDate);
  const roomPrice = room ? (room.price || room.pricePerNight) : 0;
  const totalPrice = room ? Math.max(1, nights) * Number(roomPrice) : 0;

  const newBooking = {
    bookingId: cryptoRandomId(),
    guestName: bookingData.guestName,
    guestEmail: bookingData.guestEmail,
    checkInDate: bookingData.checkInDate,
    checkOutDate: bookingData.checkOutDate,
    status: 'PENDING',
    totalPrice,
    room: room ? { ...room } : null
  };
  bookings.push(newBooking);
  writeToStorage(STORAGE_KEYS.bookings, bookings);
  return newBooking;
}

export async function updateBooking(id, bookingData) {
  const bookings = readFromStorage(STORAGE_KEYS.bookings);
  const idx = bookings.findIndex(b => String(b.bookingId) === String(id));
  if (idx === -1) throw new Error('Booking not found');
  bookings[idx] = { ...bookings[idx], ...bookingData };
  writeToStorage(STORAGE_KEYS.bookings, bookings);
  return bookings[idx];
}

export async function deleteBooking(id) {
  const bookings = readFromStorage(STORAGE_KEYS.bookings);
  const next = bookings.filter(b => String(b.bookingId) !== String(id));
  writeToStorage(STORAGE_KEYS.bookings, next);
  return true;
}

export async function updateBookingStatus(id, status) {
  const booking = await getBookingById(id);
  return updateBooking(id, { ...booking, status });
}

// Compatibility wrappers expected by components/tests
export async function getRooms(availableOnly) {
  try {
    const data = await getAllRooms();
    let rooms = Array.isArray(data) ? data : [];
    if (availableOnly) rooms = rooms.filter(r => r.available);
    return { data: rooms };
  } catch (error) {
    throw new Error('Could not load rooms');
  }
}

export async function getBookings() {
  try {
    const data = await getAllBookings();
    return { data: Array.isArray(data) ? data : [] };
  } catch (error) {
    throw new Error('Could not load bookings');
  }
}

function calculateNights(startISO, endISO) {
  try {
    const start = new Date(startISO);
    const end = new Date(endISO);
    const ms = end.getTime() - start.getTime();
    return Math.ceil(ms / (1000 * 60 * 60 * 24));
  } catch {
    return 1;
  }
}

