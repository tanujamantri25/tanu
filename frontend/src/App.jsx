import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import BookingPage from './pages/BookingPage';
import ConfirmationPage from './pages/ConfirmationPage';
import './App.css';

function App() {
  const [searchVal, setSearchVal] = useState('');

  return (
    <BrowserRouter>
      <div className="app-container">
        {/* Global Navbar */}
        <Navbar searchVal={searchVal} setSearchVal={setSearchVal} />
        
        {/* Main Content Area */}
        <main>
          <Routes>
            <Route path="/" element={<Home searchVal={searchVal} />} />
            <Route path="/movie/:id" element={<MovieDetails />} />
            <Route path="/booking/:showId" element={<BookingPage />} />
            <Route path="/confirmation/:bookingId" element={<ConfirmationPage />} />
          </Routes>
        </main>
        
        {/* Footer */}
        <footer style={{ borderTop: '1px solid var(--border)', padding: '24px 0', textAlign: 'center', fontSize: '14px', color: 'var(--text-muted)' }}>
          <div className="container">
            &copy; {new Date().getFullYear()} CinePass. All rights reserved. Made with &hearts; for movie lovers.
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
