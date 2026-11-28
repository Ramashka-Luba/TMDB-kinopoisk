import s from './FilteredPage.module.css'
import {ButtonCheckbox} from "@/common/components/Button/ButtonCheckbox/ButtonCheckbox";
import {Button} from "@/common/components/Button/Button";
import {useDiscoverMoviesQuery, useGetMovieByGenreQuery} from "@/features/movies/api/moviesApi";
import {useDebounce, usePageParam} from "@/common/hooks";
import {ListMovies} from "@/features/movies/ui/components/ListMovies/ListMovies";
import {useAppSelector} from "@/common/hooks/useAppSelector";
import {
    changeRatingAC,
    changeSortAC,
    resetFiltersAC,
    selectGenres, selectRatingMax, selectRatingMin,
    selectSort,
    toggleGenresAC
} from "@/features/movies/api/filter-slise";
import type {ChangeEvent} from "react";
import {useAppDispatch} from "@/common/hooks/useAppDispatch";
import type {SortBy} from "@/features/movies/api/moviesApi.type";
import {RatingSlider} from "@/features/movies/ui/components/RatingSlider/RatingSlider";

export const FilteredPage = () => {
    const dispatch = useAppDispatch()
    const sortBy = useAppSelector(selectSort)
    const selectedGenres = useAppSelector(selectGenres)
    const ratingMin = useAppSelector(selectRatingMin)
    const ratingMax = useAppSelector(selectRatingMax)

    const debouncedRatingMin = useDebounce(ratingMin, 400);
    const debouncedRatingMax = useDebounce(ratingMax, 400);

    const {currentPage, pageChangeHandler} = usePageParam()

    const {data: genresData} = useGetMovieByGenreQuery()
    const {data: sortData} = useDiscoverMoviesQuery({
        sort_by: sortBy,
        page: currentPage,
        with_genres: selectedGenres.length > 0 ? selectedGenres.join(',') : undefined,
        "vote_average.gte": debouncedRatingMin > 0 ? debouncedRatingMin : undefined,
        "vote_average.lte": debouncedRatingMax < 10 ? debouncedRatingMax : undefined,
    });

    const sortChangeHandler = (e: ChangeEvent<HTMLSelectElement>) => {
        dispatch(changeSortAC({sortBy: e.currentTarget.value as SortBy}))
        pageChangeHandler(1);
    }

    const ratingChangeHandler = (min: number, max: number) => {
        dispatch(changeRatingAC({ min, max }));
        pageChangeHandler(1);
    };

    const genresChangeHandler = (genreId: number) => {
        dispatch(toggleGenresAC({genreId}))
        pageChangeHandler(1);
    }

    const resetFiltersHandler = () => {
        dispatch(resetFiltersAC());
        pageChangeHandler(1);
    };

    return (
        <div className={s.container}>
            <aside className={s.filters}>
                <h2 className={s.filtersTitle}>Filters / Sort</h2>

                <div className={s.sortControls}>
                    <label>Sort by</label>
                    <select
                        className={s.sortSelect}
                        onChange={sortChangeHandler}
                        value={sortBy}
                    >
                        <option value="popularity.desc">Popularity ↓</option>
                        <option value="popularity.asc">Popularity ↑</option>
                        <option value="vote_average.desc">Rating ↓</option>
                        <option value="vote_average.asc">Rating ↑</option>
                        <option value="primary_release_date.desc">Release Date ↓</option>
                        <option value="primary_release_date.asc">Release Date ↑</option>
                        <option value="original_title.asc">Title A-Z</option>
                        <option value="original_title.desc">Title Z-A</option>
                    </select>
                </div>

                    <RatingSlider
                        minVal={ratingMin}
                        maxVal={ratingMax}
                        onChange={ratingChangeHandler}
                    />
                
                <div className={s.genres}>
                    {genresData?.genres.map((genre) => (
                        <ButtonCheckbox
                            key={genre.id}
                            id={genre.id}
                            title={genre.name}
                            checked={selectedGenres.includes(genre.id)}
                            onChange={() => genresChangeHandler(genre.id)}
                        />
                    ))}
                </div>

                <Button title={'Reset filters'} onClick={resetFiltersHandler}/>
            </aside>

            <ListMovies
                data={sortData?.results}
                totalPages={sortData?.total_pages}
                currentPage={currentPage}
                onChangePage={pageChangeHandler}
            />
        </div>
    );
};