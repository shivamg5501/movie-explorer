/**
 * SearchBar Component
 * Reusable search input field
 */

import { useState } from 'react';

export default function SearchBar({ placeholder, onSearch }) {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchTerm);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="flex gap-2">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={placeholder || 'Search...'}
          className="input-field flex-grow"
        />
        <button type="submit" className="btn-primary">
          Search
        </button>
      </div>
    </form>
  );
}
