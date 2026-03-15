import Card from './Card'

const Gallery = ({ photos, favourites, toggleFav }) => {
  return (
    <div className="mt-16">
        <div className="flex justify-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-green-400 border-2
           border-white px-6 py-2 rounded-xl bg-black shadow-md">
            CLICKS
          </h2>
        </div>

    <div className="grid gap-8 lg:grid-cols-4 md:grid-cols-1 sm:grid-cols-2 ">
            {photos.map((photo) => (
            <Card key={photo.id} photo={photo} isFav={favourites.includes(photo.id)}
            toggleFav={toggleFav}/>
          ))}
        </div>

      </div>
  )
}

export default Gallery