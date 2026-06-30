import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, CreditCard, Film, Calendar, Clock, MapPin, ShieldAlert } from 'lucide-react';
import SeatLayout from '../components/SeatLayout';

const BookingPage = () => {
  const { showId } = useParams();
  const navigate = useNavigate();
  
  const [show, setShow] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSeats, setSelectedSeats] = useState([]);
  
  // Form details
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const fetchShowDetails = async () => {
      try {
        setLoading(true);
        const res = await fetch(`http://localhost:5050/api/shows/${showId}`);
        if (!res.ok) throw new Error('Show not found');
        const data = await res.json();
        setShow(data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching show details:', err);
        setLoading(false);
      }
    };

    fetchShowDetails();
  }, [showId]);

  const handleSeatClick = (seatId) => {
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(seat => seat !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    if (!selectedSeats.length) {
      setErrorMessage('Please select at least one seat.');
      return;
    }
    
    try {
      setBookingLoading(true);
      setErrorMessage('');

      const res = await fetch('http://localhost:5050/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          showId,
          seats: selectedSeats,
          customerName,
          customerEmail,
          customerPhone
        })
      });

      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.message || 'Something went wrong during checkout.');
      }

      setBookingLoading(false);
      // Redirect to confirmation page with booking ID
      navigate(`/confirmation/${data._id}`);
    } catch (err) {
      setErrorMessage(err.message);
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loader">
        <div className="spinner"></div>
        <p>Loading show details and seat configuration...</p>
      </div>
    );
  }

  if (!show) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>
        <ShieldAlert size={64} style={{ color: 'var(--danger)', marginBottom: '20px' }} />
        <h2>Showtime Not Found</h2>
        <p>The showtime you are trying to access does not exist or has expired.</p>
        <Link to="/" className="btn-primary" style={{ marginTop: '24px' }}>
          Back to Home
        </Link>
      </div>
    );
  }

  const ticketPrice = show.price;
  const subtotal = selectedSeats.length * ticketPrice;
  const bookingFee = selectedSeats.length > 0 ? 1.50 : 0.00; // Small fixed booking charge
  const totalAmount = subtotal + bookingFee;

  // Format date helper: YYYY-MM-DD -> Month DD, YYYY
  const formatDateStr = (dateStr) => {
    try {
      const options = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' };
      return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', options);
    } catch (e) {
      return dateStr;
    }
  };

  return (
    <div className="container">
      <button onClick={() => navigate(-1)} className="btn-back">
        <ArrowLeft size={16} />
        Back to Movie
      </button>

      {/* Show Details Header Summary */}
      <div className="glass" style={{ borderRadius: 'var(--radius-md)', padding: '20px', marginBottom: '30px', display: 'flex', flexWrap: 'wrap', gap: '24px', alignItems: 'center' }}>
        <img 
          src={show.movie.posterUrl} 
          alt={show.movie.title} 
          style={{ width: '60px', height: '90px', objectFit: 'cover', borderRadius: '6px', border: '1px solid var(--border)' }} 
        />
        <div>
          <h2 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '6px' }}>{show.movie.title}</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', fontSize: '14px', color: 'var(--text-muted)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Calendar size={14} />{formatDateStr(show.date)}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={14} />{show.time}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={14} />{show.hallName}</span>
          </div>
        </div>
      </div>

      {errorMessage && (
        <div className="glass" style={{ borderLeft: '4px solid var(--danger)', padding: '16px', borderRadius: '8px', marginBottom: '24px', color: 'var(--danger)', fontSize: '15px' }}>
          {errorMessage}
        </div>
      )}

      {/* Grid: Seats Map Left, Checkout Form Right */}
      <div className="booking-grid">
        <SeatLayout 
          bookedSeats={show.bookedSeats} 
          selectedSeats={selectedSeats} 
          onSeatClick={handleSeatClick} 
        />

        <div className="checkout-panel glass">
          <h3 className="checkout-title">Order Summary</h3>
          
          <div className="summary-item">
            <span>Ticket Price ({selectedSeats.length}x)</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-item">
            <span>Service Charge</span>
            <span>${bookingFee.toFixed(2)}</span>
          </div>
          <div className="summary-item total">
            <span>Total Payable</span>
            <span>${totalAmount.toFixed(2)}</span>
          </div>

          <form onSubmit={handleBookingSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input 
                type="text" 
                id="name" 
                required 
                placeholder="Enter your name" 
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input 
                type="email" 
                id="email" 
                required 
                placeholder="name@example.com" 
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input 
                type="tel" 
                id="phone" 
                required 
                placeholder="e.g. +1 (555) 000-0000" 
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
              />
            </div>

            <button 
              type="submit" 
              className="btn-checkout"
              disabled={selectedSeats.length === 0 || bookingLoading}
            >
              {bookingLoading ? 'Processing Booking...' : (
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                  <CreditCard size={18} />
                  Book Ticket
                </span>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
