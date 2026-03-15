import React from 'react'

const SearchBar = ({ search, onSearch }) => {
  return (
    <div className="mb-6 flex justify-center">
      <input
        type="text" placeholder="Search by author..." value={search} 
        onChange={(e) => onSearch(e.target.value)}
        className="w-full max-w-md px-4 py-2.5 rounded-full border border-white
       bg-black text-white placeholder-gray-400 shadow-sm focus:outline-none
        focus:ring-2 focus:ring-green-400 focus:border-green-400 
        hover:shadow-green-500/20 transition-all duration-300"/>
    </div>
  )
}

export default SearchBar