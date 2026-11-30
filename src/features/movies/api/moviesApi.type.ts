import * as z from "zod";
import {
    CardResponseSchema, CastMemberSchema,
    CategoryTypeSchema, CrewMemberSchema, DiscoverParamsSchema, GenreSchema, GenresResponseSchema,
    GetMoviesArgsSchema, MovieCollectionSchema, MovieDetailsSchema,
    MovieItemSchema,
    type MovieResponseSchema, PersonBaseSchema, ProductionCompanySchema, ProductionCountrySchema,
    SortBySchema, SpokenLanguageSchema
} from "@/features/movies/model/schema";

export type MovieResponse = z.infer<typeof MovieResponseSchema>;
export type MovieItem = z.infer<typeof MovieItemSchema>;
export type GetMoviesArgs = z.infer<typeof GetMoviesArgsSchema>;
export type CategoryType = z.infer<typeof CategoryTypeSchema>;
export type MovieDetails = z.infer<typeof MovieDetailsSchema>;
export type Genre = z.infer<typeof GenreSchema>;
export type ProductionCompany = z.infer<typeof ProductionCompanySchema>;
export type ProductionCountry = z.infer<typeof ProductionCountrySchema>;
export type SpokenLanguage = z.infer<typeof SpokenLanguageSchema>;
export type MovieCollection = z.infer<typeof MovieCollectionSchema>;
export type CardResponse = z.infer<typeof CardResponseSchema>;
export type PersonBase = z.infer<typeof PersonBaseSchema>;
export type CastMember = z.infer<typeof CastMemberSchema>;
export type CrewMember = z.infer<typeof CrewMemberSchema>;
export type SortBy = z.infer<typeof SortBySchema>;
export type DiscoverParams = z.infer<typeof DiscoverParamsSchema>;
export type GenresResponse = z.infer<typeof GenresResponseSchema>;


// Discover
// export type SortBy =
//     | "popularity.asc"
//     | "popularity.desc"
//     | "vote_average.asc"
//     | "vote_average.desc"
//     | "primary_release_date.asc"
//     | "primary_release_date.desc"
//     | "original_title.desc"
//     | "original_title.asc";
//
// export type DiscoverParams = {
//     sort_by?: SortBy;
//     "vote_average.gte"?: number;
//     "vote_average.lte"?: number;
//     with_genres?: string;
//     page?: number;
// };
//
// export type GenresResponse = {
//     genres: Genre[];
// };
//
// // for movie By Category
// export type MovieResponse = {
//     page: number;
//     results: MovieItem[];
//     total_pages: number;
//     total_results: number;
// }
//
// export type MovieItem = {
//     adult: boolean;
//     backdrop_path: string | null;
//     genre_ids: number[];
//     id: number;
//     original_language: string;
//     original_title: string;
//     overview: string;
//     popularity: number;
//     poster_path: string | null;
//     release_date: string;
//     title: string;
//     video: boolean;
//     vote_average: number;
//     vote_count: number;
// }
//
// export type GetMoviesArgs = {
//     query?: string
//     include_adult?: boolean
//     language?: string
//     primary_release_year?: string
//     page?: number
//     region?: string
//     year?: string
// }
//
// export type CategoryType = 'popular' | 'now_playing' | 'top_rated' | 'upcoming'
//
// // for Movie By Id
// export type MovieDetails = Omit<MovieItem, 'genre_ids'> & {
//     belongs_to_collection: MovieCollection | null;
//     budget: number;
//     genres: Genre[];
//     homepage: string | null;
//     imdb_id: string | null;
//     origin_country: string[];
//     production_companies: ProductionCompany[];
//     production_countries: ProductionCountry[];
//     revenue: number;
//     runtime: number | null;
//     softcore: boolean;
//     spoken_languages: SpokenLanguage[];
//     status: string;
//     tagline: string;
// }
//
// export type Genre = {
//     id: number;
//     name: string;
// }
//
// export type ProductionCompany = {
//     id: number;
//     logo_path: string | null;
//     name: string;
//     origin_country: string;
// }
//
// export type ProductionCountry = {
//     iso_3166_1: string;
//     name: string;
// }
//
// export type SpokenLanguage = {
//     english_name: string;
//     iso_639_1: string;
//     name: string;
// }
//
// export type MovieCollection = {
//     id: number;
//     name: string;
//     poster_path: string | null;
//     backdrop_path: string | null;
// }
//
// // for Movie Credit By Id
// export type CardResponse = {
//     id: number;
//     cast: CastMember[];
//     crew: CrewMember[];
// }
//
// export type PersonBase = {
//     adult: boolean;
//     gender: number; // 0 - не указан, 1 - женский, 2 - мужской, 3 - небинарный
//     id: number;
//     known_for_department: string;
//     name: string;
//     original_name: string;
//     popularity: number;
//     profile_path: string | null;
//     credit_id: string;
// }
//
// export type CastMember =  PersonBase & {
//     cast_id: number;
//     character: string;
//     order: number;
// }
//
// export type CrewMember = PersonBase & {
//     department: string;
//     job: string;
// }
