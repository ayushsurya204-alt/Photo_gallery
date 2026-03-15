import React from 'react'
import toast from 'react-hot-toast'

const Card = ({ photo,isFav,toggleFav }) => {

  const handleClick = () => {
    toggleFav(photo.id)

    if (!isFav) {
      toast.success("Added to favourites 💚")
    } else {
      toast("Removed from favourites 🤍")
    }
  }

  return (
    <div className="bg-zinc-900 rounded-2xl overflow-hidden border-2border-white
      shadow-md hover:shadow-green-500/30 hover:border-green-400 transform 
      hover:-translate-y-2 transition-all duration-300">

      {/* IMAGE */}
      <img
        src={photo.download_url}
        alt={photo.author}
        className="w-full h-52 object-cover 
        hover:scale-105 transition-transform duration-300"
      />

      {/* AUTHOR */}
      <div className="p-4">
        <p className="font-bold text-white truncate text-lg">
          {photo.author}
        </p>
      </div>

      <div className="bg-green-500 flex items-center justify-center py-3">

        {/* Fav Toggle */}
        <button onClick={handleClick} 
         className=" w-12 h-12 bg-black rounded-full flex items-center 
         justify-center text-2xl border-2 border-white hover:scale-110
         hover:border-green-300 transition-all">
          {isFav ? "💚" : "🤍"}
        </button>

      </div>
    </div>
  )
}

export default Card