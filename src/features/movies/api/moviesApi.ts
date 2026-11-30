import {baseApi} from "@/app/baseApi";
import type {
    CardResponse, DiscoverParams, GenresResponse,
    GetMoviesArgs,
    MovieDetails,
    MovieResponse
} from "@/features/movies/api/moviesApi.type";
import {withZodCatch} from "@/common/utils";
import {
    CardResponseSchema,
    GenresResponseSchema,
    MovieDetailsSchema,
    MovieResponseSchema
} from "@/features/movies/model/schema";

export const moviesApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        getMoviesByCategory: build.query<MovieResponse, {category: string, params: GetMoviesArgs}>({
            query: ({ category, params: { page }}) => ({
                url: `movie/${category}`,
                params: { page }
            }),
            ...withZodCatch(MovieResponseSchema),
            providesTags: ['Movies']
        }),

        searchMovies: build.query<MovieResponse, GetMoviesArgs>({
            query: (params) => ({
                url: 'search/movie',
                params
            }),
            ...withZodCatch(MovieResponseSchema),
            providesTags: ['Movies']
        }),

        getMovieById: build.query<MovieDetails, number>({
            query: (movieId) => ({
                url: `movie/${movieId}`,
            }),
            ...withZodCatch(MovieDetailsSchema),
            providesTags: ['Movies']
        }),

        getMovieCreditsById: build.query<CardResponse, number>({
            query: (movieId) => ({
                url: `movie/${movieId}/credits`,
            }),
            ...withZodCatch(CardResponseSchema),
            providesTags: ['Movies']
        }),

        getSimilarMovie: build.query<MovieResponse, number>({
            query: (movieId) => ({
                url: `movie/${movieId}/similar`,
            }),
            ...withZodCatch(MovieResponseSchema),
            providesTags: ['Movies']
        }),

        discoverMovies: build.query<MovieResponse, DiscoverParams>({
            query: (params) => ({
                url: 'discover/movie',
                params
            }),
            ...withZodCatch(MovieResponseSchema),
            providesTags: ['Movies']
        }),

        getMovieByGenre: build.query<GenresResponse, void>({
            query: () => ({
                url: 'genre/movie/list',
            }),
            ...withZodCatch(GenresResponseSchema),
            providesTags: ['Movies']
        }),
    })
})

export const {
    useGetMoviesByCategoryQuery,
    useSearchMoviesQuery,
    useGetMovieByIdQuery,
    useGetMovieCreditsByIdQuery,
    useGetSimilarMovieQuery,
    useDiscoverMoviesQuery,
    useGetMovieByGenreQuery
} = moviesApi

