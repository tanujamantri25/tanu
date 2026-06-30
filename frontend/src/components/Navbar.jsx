import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Film, Search } from 'lucide-react';

const Navbar = ({ searchVal, setSearchVal }) => {
  const navigate = useNavigate();

  const handleSearchChange = (e) => {
    setSearchVal(e.target.value);
    // If we're not on home, navigate to home when user starts searching
    if (window.location.pathname !== '/') {
      navigate('/');
    }
  };

  return (
    <header className="navbar glass">
      <div className="container nav-container">
        <Link to="/" className="brand" onClick={() => setSearchVal('')}>
          <Film className="brand-icon" size={28} strokeWidth={2.5} />
          <span>CINEPASS</span>
        </Link>
        
        <div className="nav-search">
          <Search className="nav-search-icon" size={18} />
          <input 
            type="text" 
            placeholder="Search movies..." 
            value={searchVal}
            onChange={handleSearchChange}
          />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
