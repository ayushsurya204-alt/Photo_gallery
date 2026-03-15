import React from 'react'

const Loader = () => {
  return (
    <div className="flex flex-col items-center mt-24 space-y-4">
      <div className="animate-spin rounded-full h-16 w-16
      border-t-4 border-indigo-500 border-b-4 border-pink-500"></div>

      <p className="text-gray-600 font-medium">
        Loading photos...
      </p>
    </div>
  )
}

export default Loader