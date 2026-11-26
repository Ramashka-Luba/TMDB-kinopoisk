import {createSlice} from "@reduxjs/toolkit";

export type FavoriteMovie = {
    id: number
    title: string
    poster_path: string | null;
    vote_average: number;
}

// Хелпер для начальной загрузки из localStorage
const favoritesFromStorage = (): FavoriteMovie[]=> {
    try {
        const stored = localStorage.getItem("favorites");
        return stored ? JSON.parse(stored) : [];
    } catch {
        return [];
    }
}

export const movieSlice = createSlice({
    name: "movie",
    initialState: {
        favorites: favoritesFromStorage()
    },
    selectors: {
        selectFavorites: (state) => state.favorites,
    },
    reducers: (create) => ({
        toggleFavoritesAC: create.reducer<FavoriteMovie>((state, action) => {
            const movies = state.favorites.some(movie => movie.id === action.payload.id)

            if (movies) {
                state.favorites = state.favorites.filter(movie => movie.id !== action.payload.id)
            } else {
                state.favorites.unshift(action.payload)
            }

            localStorage.setItem('favorites', JSON.stringify(state.favorites))
        })
    }),
})

export const { selectFavorites } = movieSlice.selectors
export const { toggleFavoritesAC } = movieSlice.actions
export const movieReducer = movieSlice.reducer

