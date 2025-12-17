import React from 'react';
import './SearchBar.css';

function SearchBar({ searchQuery, setSearchQuery }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        className="search-input"
        placeholder="제목 또는 내용으로 검색..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      {searchQuery && (
        <button
          className="search-clear"
          onClick={() => setSearchQuery('')}
          aria-label="검색 초기화"
        >
          ×
        </button>
      )}
    </div>
  );
}

export default SearchBar;



