import { useEffect, useState } from "react"
import toast from "react-hot-toast"

const useFetchPhotos = () => {
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null) 

  useEffect(() => {
    const fetchPhotos = async () => {
      try {
        const res = await fetch("https://picsum.photos/v2/list?limit=30")
        const data = await res.json()
        setPhotos(data)

        toast.success("Photos loaded successfully 📸")

      } catch (err) {
        console.error("Fetch error:", err)
        setError(err.message) 
        toast.error("Failed to load photos ❌")

      } finally {
        setLoading(false)
      }
    }

    fetchPhotos()
  }, [])

  return { photos, loading, error }
}

export default useFetchPhotos