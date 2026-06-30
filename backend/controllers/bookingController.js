const Booking = require('../models/Booking');
const Show = require('../models/Show');

// Helper to generate a unique booking code
const generateBookingCode = () => {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 8; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
};

// @desc    Create a new booking and reserve seats
// @route   POST /api/bookings
// @access  Public
const createBooking = async (req, res) => {
  try {
    const { showId, seats, customerName, customerEmail, customerPhone } = req.body;

    if (!showId || !seats || !seats.length || !customerName || !customerEmail || !customerPhone) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Find the show
    const show = await Show.findById(showId);
    if (!show) {
      return res.status(404).json({ message: 'Show not found' });
    }

    // Check if any of the selected seats are already booked
    const alreadyBooked = seats.some(seat => show.bookedSeats.includes(seat));
    if (alreadyBooked) {
      return res.status(400).json({ message: 'One or more selected seats are already booked. Please choose other seats.' });
    }

    // Calculate total price
    const totalAmount = show.price * seats.length;

    // Generate unique booking code
    let bookingCode;
    let codeExists = true;
    while (codeExists) {
      bookingCode = generateBookingCode();
      const existingCode = await Booking.findOne({ bookingCode });
      if (!existingCode) {
        codeExists = false;
      }
    }

    // Create the booking
    const booking = new Booking({
      show: showId,
      seats,
      totalAmount,
      customerName,
      customerEmail,
      customerPhone,
      bookingCode
    });

    const savedBooking = await booking.save();

    // Update the Show's booked seats list
    show.bookedSeats.push(...seats);
    await show.save();

    // Populate references before returning
    const populatedBooking = await Booking.findById(savedBooking._id)
      .populate({
        path: 'show',
        populate: {
          path: 'movie',
          select: 'title posterUrl duration language rating'
        }
      });

    res.status(201).json(populatedBooking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get booking details by ID
// @route   GET /api/bookings/:id
// @access  Public
const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate({
        path: 'show',
        populate: {
          path: 'movie',
          select: 'title posterUrl duration language rating bannerUrl'
        }
      });

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createBooking,
  getBookingById
};
