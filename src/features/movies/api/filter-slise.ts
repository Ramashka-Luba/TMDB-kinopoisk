import {createSlice} from "@reduxjs/toolkit";
import type {SortBy} from "@/features/movies/api/moviesApi.type";

export const filterSlice = createSlice({
    name: "filter",
    initialState: {
        sortBy: "popularity.desc" as SortBy,
        genres: [] as number[],
        ratingMin: 0,
        ratingMax: 10
    },
    selectors: {
        selectSort: (state) => state.sortBy,
        selectGenres: (state) => state.genres,
        selectRatingMin: (state) => state.ratingMin,
        selectRatingMax: (state) => state.ratingMax
    },
    reducers: (create) => ({
        changeSortAC: create.reducer<{ sortBy: SortBy }>((state, action) => {
            state.sortBy = action.payload.sortBy
        }),

        changeRatingAC: create.reducer<{ min: number; max: number }>((state, action) => {
            state.ratingMin = action.payload.min;
            state.ratingMax = action.payload.max
        }),

        toggleGenresAC: create.reducer<{ genreId: number }>((state, action) => {
            const id = action.payload.genreId
            if (state.genres.includes(id)) {
                state.genres = state.genres.filter(genre => genre !== id)
            } else {
                state.genres.push(id)
            }
        }),

        resetFiltersAC: create.reducer((state) => {
            state.sortBy = "popularity.desc";
            state.genres = [];
            state.ratingMin = 0;
            state.ratingMax = 10
        }),
    }),
})

export const { selectSort, selectGenres, selectRatingMin, selectRatingMax } = filterSlice.selectors
export const { changeSortAC, toggleGenresAC, changeRatingAC, resetFiltersAC } = filterSlice.actions
export const filterReducer = filterSlice.reducer



