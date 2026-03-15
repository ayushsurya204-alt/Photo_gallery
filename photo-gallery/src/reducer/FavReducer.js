export const favReducer = (state, action) => {
  switch (action.type) {
    case "TOGGLE_FAV":
      const exists = state.includes(action.payload)

      const updated = exists ?(state.filter((id) => id !== action.payload)) 
      : ([...state, action.payload])

      localStorage.setItem("favourites",JSON.stringify(updated))
      
      return updated

    case "LOAD_FAV":
      return (action.payload || [])

    default:
      return state
  }
}