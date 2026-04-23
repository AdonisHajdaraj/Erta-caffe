import { useState } from 'react';

const SearchBar = ({ searchTerm, setSearchTerm }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="position-relative">
      <div className="input-group">
        <span className="input-group-text bg-white border-end-0 rounded-start-pill" style={{
          border: `2px solid ${isFocused ? '#8B4513' : 'rgba(139, 69, 19, 0.2)'}`,
          borderRight: 'none',
          paddingLeft: '20px'
        }}>
          <i className="bi bi-search" style={{ 
            color: isFocused ? '#8B4513' : '#6c757d',
            transition: 'color 0.3s ease'
          }}></i>
        </span>
        <input
          type="text"
          className="form-control border-start-0 rounded-end-pill py-3"
          placeholder="Search coffee, desserts, drinks..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          style={{
            border: `2px solid ${isFocused ? '#8B4513' : 'rgba(139, 69, 19, 0.2)'}`,
            borderLeft: 'none',
            fontSize: '0.95rem',
            color: '#2c1810',
            transition: 'all 0.3s ease',
            boxShadow: isFocused ? '0 0 0 4px rgba(139, 69, 19, 0.1)' : 'none'
          }}
        />
        {searchTerm && (
          <button
            className="btn position-absolute end-0 top-50 translate-middle-y me-2"
            onClick={() => setSearchTerm('')}
            style={{ 
              zIndex: 5, 
              color: '#6c757d',
              border: 'none',
              background: 'transparent'
            }}
          >
            <i className="bi bi-x-circle-fill"></i>
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchBar;