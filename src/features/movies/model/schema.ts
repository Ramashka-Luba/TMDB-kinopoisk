import * as z from "zod"

// For Movie By Category
export const MovieItemSchema = z.object({
    adult: z.boolean(),
    backdrop_path: z.string().nullable(),
    genre_ids: z.array(z.number()),
    id: z.number(),
    original_language: z.string(),
    original_title: z.string(),
    overview: z.string(),
    popularity: z.number(),
    poster_path: z.string().nullable(),
    release_date: z.string(),
    title: z.string(),
    video: z.boolean(),
    vote_average: z.number(),
    vote_count: z.number(),
});

export const MovieResponseSchema = z.object({
    page: z.number(),
    results: z.array(MovieItemSchema),
    total_pages: z.number(),
    total_results: z.number(),
});

export const GetMoviesArgsSchema = z.object({
    query: z.string().optional(),
    include_adult: z.boolean().optional(),
    language: z.string().optional(),
    primary_release_year: z.string().optional(),
    page: z.number().optional(),
    region: z.string().optional(),
    year: z.string().optional(),
});

export const CategoryTypeSchema = z.literal(['popular', 'now_playing', 'top_rated', 'upcoming',]);

// For Movie By Id
export const GenreSchema = z.object({
    id: z.number(),
    name: z.string(),
});

export const ProductionCompanySchema = z.object({
    id: z.number(),
    logo_path: z.string().nullable(),
    name: z.string(),
    origin_country: z.string(),
});

export const ProductionCountrySchema = z.object({
    iso_3166_1: z.string(),
    name: z.string(),
});

export const SpokenLanguageSchema = z.object({
    english_name: z.string(),
    iso_639_1: z.string(),
    name: z.string(),
});

export const MovieCollectionSchema = z.object({
    id: z.number(),
    name: z.string(),
    poster_path: z.string().nullable(),
    backdrop_path: z.string().nullable(),
});

export const MovieDetailsSchema = MovieItemSchema.omit({ genre_ids: true }).extend({
    belongs_to_collection: MovieCollectionSchema.nullable(),
    budget: z.number(),
    genres: z.array(GenreSchema),
    homepage: z.string().nullable(),
    imdb_id: z.string().nullable(),
    origin_country: z.array(z.string()),
    production_companies: z.array(ProductionCompanySchema),
    production_countries: z.array(ProductionCountrySchema),
    revenue: z.number(),
    runtime: z.number().nullable(),
    softcore: z.boolean(),
    spoken_languages: z.array(SpokenLanguageSchema),
    status: z.string(),
    tagline: z.string(),
});

// For Movie Credit By Id
export const PersonBaseSchema = z.object({
    adult: z.boolean(),
    gender: z.number(), // 0 - не указан, 1 - женский, 2 - мужской, 3 - небинарный
    id: z.number(),
    known_for_department: z.string(),
    name: z.string(),
    original_name: z.string(),
    popularity: z.number(),
    profile_path: z.string().nullable(),
    credit_id: z.string(),
});

export const CastMemberSchema = PersonBaseSchema.extend({
    cast_id: z.number(),
    character: z.string(),
    order: z.number(),
});

export const CrewMemberSchema = PersonBaseSchema.extend({
    department: z.string(),
    job: z.string(),
});

export const CardResponseSchema = z.object({
    id: z.number(),
    cast: z.array(CastMemberSchema),
    crew: z.array(CrewMemberSchema),
});

// for Discover
export const SortBySchema = z.literal([
    "popularity.asc",
    "popularity.desc",
    "vote_average.asc",
    "vote_average.desc",
    "primary_release_date.asc",
    "primary_release_date.desc",
    "original_title.desc",
    "original_title.asc"
])

export const DiscoverParamsSchema = z.object({
    sort_by: z.string().optional(),
    "vote_average.gte": z.number().optional(),
    "vote_average.lte": z.number().optional(),
    with_genres: z.string().optional(),
    page: z.number().optional(),
})

export const GenresResponseSchema = z.object({
    genres: z.array(GenreSchema),
})