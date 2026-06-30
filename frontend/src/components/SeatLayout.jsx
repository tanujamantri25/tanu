import React from 'react';

const SeatLayout = ({ bookedSeats = [], selectedSeats = [], onSeatClick }) => {
  const rows = ['A', 'B', 'C', 'D', 'E', 'F'];
  const seatsPerRow = 10;

  const handleSeatClick = (seatId) => {
    if (bookedSeats.includes(seatId)) return; // Can't select already booked seats
    onSeatClick(seatId);
  };

  return (
    <div className="seat-selection-card glass">
      <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '30px' }}>Choose Your Seats</h3>
      
      {/* Screen Graphic */}
      <div className="screen-container">
        <div className="screen-visual"></div>
        <div className="screen-text">Screen This Way</div>
      </div>
      
      {/* Seat Grid */}
      <div className="seats-grid">
        {rows.map((row) => (
          <div className="seat-row" key={row}>
            <span className="row-label">{row}</span>
            <div className="row-seats">
              {Array.from({ length: seatsPerRow }).map((_, idx) => {
                const seatNumber = idx + 1;
                const seatId = `${row}${seatNumber}`;
                const isBooked = bookedSeats.includes(seatId);
                const isSelected = selectedSeats.includes(seatId);
                
                let seatClass = 'seat';
                if (isBooked) seatClass += ' reserved';
                if (isSelected) seatClass += ' selected';
                
                return (
                  <button
                    key={seatId}
                    className={seatClass}
                    onClick={() => handleSeatClick(seatId)}
                    disabled={isBooked}
                    title={seatId + (isBooked ? ' (Reserved)' : '')}
                  >
                    {seatNumber}
                  </button>
                );
              })}
            </div>
            <span className="row-label">{row}</span>
          </div>
        ))}
      </div>
      
      {/* Legend */}
      <div className="seat-legend">
        <div className="legend-item">
          <div className="legend-box available"></div>
          <span>Available</span>
        </div>
        <div className="legend-item">
          <div className="legend-box selected"></div>
          <span>Selected</span>
        </div>
        <div className="legend-item">
          <div className="legend-box reserved"></div>
          <span>Reserved</span>
        </div>
      </div>
    </div>
  );
};

export default SeatLayout;
