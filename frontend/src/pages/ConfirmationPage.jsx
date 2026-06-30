import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Check, ShieldAlert, Home, Printer } from 'lucide-react';
import DigitalTicket from '../components/DigitalTicket';

const ConfirmationPage = () => {
  const { bookingId } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookingDetails = async () => {
      try {
        setLoading(true);
        const res = await fetch(`http://localhost:5050/api/bookings/${bookingId}`);
        if (!res.ok) throw new Error('Booking not found');
        const data = await res.json();
        setBooking(data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching booking details:', err);
        setLoading(false);
      }
    };

    fetchBookingDetails();
  }, [bookingId]);

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="loader">
        <div className="spinner"></div>
        <p>Generating your digital ticket receipt...</p>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>
        <ShieldAlert size={64} style={{ color: 'var(--danger)', marginBottom: '20px' }} />
        <h2>Booking Details Not Found</h2>
        <p>The booking reference you provided could not be loaded.</p>
        <Link to="/" className="btn-primary" style={{ marginTop: '24px' }}>
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="success-container">
        
        {/* Success Icon */}
        <div className="success-icon-wrapper">
          <Check size={40} strokeWidth={3} />
        </div>
        
        <h2 className="success-title">Booking Confirmed!</h2>
        <p className="success-message">Your seats have been successfully reserved. Present the digital barcode at the theater entrance.</p>
        
        {/* Ticket receipt card */}
        <DigitalTicket booking={booking} />

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '16px', marginTop: '20px', width: '100%', maxWidth: '420px' }}>
          <button 
            onClick={handlePrint}
            className="btn-back" 
            style={{ flex: 1, margin: 0, justifyContent: 'center' }}
          >
            <Printer size={16} />
            Print Receipt
          </button>
          <Link 
            to="/" 
            className="btn-primary" 
            style={{ flex: 1, textDecoration: 'none', justifyContent: 'center' }}
          >
            <Home size={16} />
            Book More
          </Link>
        </div>

      </div>
    </div>
  );
};

export default ConfirmationPage;
