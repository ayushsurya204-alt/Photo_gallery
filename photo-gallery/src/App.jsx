import  {useCallback, useMemo, useReducer,useState,useEffect} from "react"

import useFetchPhotos from "./hooks/useFetchPhotos"
import SearchBar from "./components/SearchBar"
import Loader from "./components/Loader"
import { favReducer } from "./reducer/FavReducer"
import Gallery from "./components/Gallery"

const App = () => {
  const { photos, loading } = useFetchPhotos()
  const [search, setSearch] = useState("")

  const [favourites, dispatch] = useReducer(favReducer,[])

  useEffect(() => {
    const saved = JSON.parse(
      localStorage.getItem("favourites")
    )
    dispatch({ type: "LOAD_FAV", payload: saved })
  }, [])

  const toggleFav = (id) => {
    dispatch({ type: "TOGGLE_FAV", payload: id })
  }

  const handleSearch = useCallback((value) => {
    setSearch(value)
  }, [])

  const filteredPhotos = useMemo(() => {
    return photos.filter((photo) =>
      photo.author
        .toLowerCase()
        .includes(search.toLowerCase())
    )
  }, [photos, search])

  return (
    <div className="min-h-screen bg-black">

      {/* MAIN CONTAINER */}
      <div className="max-w-7xl mx-auto px-6 py-12">

    {/* HEADER  */}
<div className="flex justify-center mb-16">
  <h1
    className="text-5xl md:text-6xl font-extrabold  text-green-400
     border-4 border-white px-12 py-4 rounded-2xl shadow-lg bg-black
    hover:shadow-green-500/40 transition-all" >
    Photo Gallery
  </h1>
</div>

        {/*  SEARCH SECTION */}
        <div className="mb-16">
          <SearchBar
            search={search}
            onSearch={handleSearch}
          />
        </div>

        {/* CONTENT SECTION */}
        <div className="mt-8">
          {loading ? (
            <Loader />
          ) : (
            <Gallery
              photos={filteredPhotos}
              favourites={favourites}
              toggleFav={toggleFav}
            />
          )}
        </div>

      </div>
    </div>
  )
}

export default App