import { useState, useEffect } from 'react'

export default function SearchBar({ searchTerm, onSearchChange }) {
  const [localSearch, setLocalSearch] = useState(searchTerm)

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearchChange(localSearch)
    }, 300)

    return () => clearTimeout(timer)
  }, [localSearch, onSearchChange])

  return (
    <div className="search-bar">
      <span className="search-icon">🔍</span>
      <input
        type="text"
        placeholder="Search notes..."
        value={localSearch}
        onChange={(e) => setLocalSearch(e.target.value)}
      />
      {localSearch && (
        <button
          onClick={() => { setLocalSearch(''); onSearchChange('') }}
          className="clear-search"
        >
          &times;
        </button>
      )}
    </div>
  )
}
