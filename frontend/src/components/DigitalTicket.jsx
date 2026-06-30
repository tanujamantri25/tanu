import React from 'react';
import { Calendar, Clock, MapPin, User, Armchair, CircleDollarSign } from 'lucide-react';

const DigitalTicket = ({ booking }) => {
  const { bookingCode, customerName, seats, totalAmount, show } = booking;
  const { movie, date, time, hallName } = show;

  // Format date helper: YYYY-MM-DD -> Month DD, YYYY
  const formatDate = (dateStr) => {
    try {
      const options = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' };
      return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', options);
    } catch (e) {
      return dateStr;
    }
  };

  return (
    <div className="ticket-card glass">
      {/* Banner Header */}
      <div className="ticket-header">
        <img 
          src={movie.bannerUrl || "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1200&auto=format&fit=crop"} 
          alt={movie.title} 
          className="ticket-header-banner" 
        />
        <h3 className="ticket-header-title">{movie.title}</h3>
      </div>
      
      {/* Ticket Body */}
      <div className="ticket-body">
        <div className="ticket-grid">
          <div>
            <div className="ticket-label">
              <Calendar size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
              Date
            </div>
            <div className="ticket-value">{formatDate(date)}</div>
          </div>
          <div>
            <div className="ticket-label">
              <Clock size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
              Time
            </div>
            <div className="ticket-value">{time}</div>
          </div>
          <div>
            <div className="ticket-label">
              <MapPin size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
              Hall / Screen
            </div>
            <div className="ticket-value">{hallName}</div>
          </div>
          <div>
            <div className="ticket-label">
              <User size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
              Guest
            </div>
            <div className="ticket-value" style={{ textTransform: 'capitalize' }}>{customerName}</div>
          </div>
          <div>
            <div className="ticket-label">
              <Armchair size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
              Seats
            </div>
            <div className="ticket-value">{seats.join(', ')}</div>
          </div>
          <div>
            <div className="ticket-label">
              <CircleDollarSign size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
              Total Paid
            </div>
            <div className="ticket-value" style={{ color: 'var(--secondary)' }}>${totalAmount.toFixed(2)}</div>
          </div>
        </div>
        
        {/* Ticket Tear Off Dashed Line with Punches */}
        <div className="ticket-divider"></div>
        
        {/* Barcode Segment */}
        <div className="ticket-barcode-container">
          <div className="ticket-barcode"></div>
          <div className="ticket-code">{bookingCode}</div>
        </div>
      </div>
    </div>
  );
};

export default DigitalTicket;
