import React from 'react';
import { MdSearch, MdFilterList, MdClear } from 'react-icons/md';

const SearchFilter = ({ searchTerm, onSearchChange, selectedGenre, onGenreChange, genres, onClearFilters }) => {
  return (
    <div className="search-filter-container">
      <div className="search-box">
        <MdSearch className="search-icon" />
        <input
          type="text"
          placeholder="Search by title or author..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="search-input"
        />
      </div>
      <div className="filter-box">
        <MdFilterList className="filter-icon" />
        <select value={selectedGenre} onChange={(e) => onGenreChange(e.target.value)} className="genre-select">
          <option value="all">All Genres</option>
          {genres.map(genre => <option key={genre} value={genre}>{genre}</option>)}
        </select>
        {(searchTerm || selectedGenre !== 'all') && (
          <button onClick={onClearFilters} className="clear-filters-btn"><MdClear /> Clear</button>
        )}
      </div>
    </div>
  );
};

export default SearchFilter;