import {configureStore} from "@reduxjs/toolkit";
import {baseApi} from "@/app/baseApi";
import {setupListeners} from "@reduxjs/toolkit/query";
import {movieReducer} from "@/features/movies/api/movie-slice";

export const store = configureStore({
    reducer: {
        [baseApi.reducerPath]: baseApi.reducer,
        movie: movieReducer
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(baseApi.middleware),
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch

setupListeners(store.dispatch)