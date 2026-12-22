import React from 'react';
import { Icon } from './Icons';

export function SearchBar({ value, onChange, onSubmit, placeholder = 'Search headphones, smartwatches, workspace gear...', light = false }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) onSubmit(value);
  };

  return (
    <form className={`search-form ${light ? 'search-form--light' : ''}`} onSubmit={handleSubmit} role="search">
      <Icon name="search" size={16} className="search-icon" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Search products"
      />
      <button type="submit" className="btn btn-primary btn-sm">
        Search
      </button>
    </form>
  );
}
