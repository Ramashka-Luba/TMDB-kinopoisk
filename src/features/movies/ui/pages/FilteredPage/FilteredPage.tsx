import s from './FilteredPage.module.css'
import {GenreCheckbox} from "@/features/movies/ui/components/GenreCheckbox/GenreCheckbox";
import {Button} from "@/common/components/Button/Button";
import {useDiscoverMoviesQuery} from "@/features/movies/api/moviesApi";
import {useDebounce, usePageParam} from "@/common/hooks";
import {ListMovies} from "@/features/movies/ui/components/ListMovies/ListMovies";
import {useAppSelector} from "@/common/hooks/useAppSelector";
import {
    resetFiltersAC,
    selectGenres,
    selectRatingMax,
    selectRatingMin,
    selectSort
} from "@/features/movies/api/filter-slise";
import {useAppDispatch} from "@/common/hooks/useAppDispatch";
import {RatingSlider} from "@/features/movies/ui/components/RatingSlider/RatingSlider";
import {FilterSelect} from "@/features/movies/ui/components/Select/FilterSelect";

export const FilteredPage = () => {
    const {currentPage, pageChangeHandler} = usePageParam()

    const dispatch = useAppDispatch()

    const sortSelect = useAppSelector(selectSort)
    const ratingMin = useAppSelector(selectRatingMin)
    const ratingMax = useAppSelector(selectRatingMax)
    const selectedGenres = useAppSelector(selectGenres)

    const debouncedRatingMin = useDebounce(ratingMin, 400);
    const debouncedRatingMax = useDebounce(ratingMax, 400);

    const {data: sortData} = useDiscoverMoviesQuery({
        sort_by: sortSelect,
        page: currentPage,
        with_genres: selectedGenres.length > 0 ? selectedGenres.join(',') : undefined,
        "vote_average.gte": debouncedRatingMin > 0 ? debouncedRatingMin : undefined,
        "vote_average.lte": debouncedRatingMax < 10 ? debouncedRatingMax : undefined,
    });

    const resetFiltersHandler = () => {
        dispatch(resetFiltersAC());
        pageChangeHandler(1);
    };

    return (
        <div className={s.container}>
            <aside className={s.filters}>
                <h2 className={s.filtersTitle}>Filters / Sort</h2>

                <FilterSelect
                    sortSelect={sortSelect}
                    pageChangeHandler={pageChangeHandler}
                />

                <RatingSlider
                    minVal={ratingMin}
                    maxVal={ratingMax}
                    pageChangeHandler={pageChangeHandler}
                />

                <GenreCheckbox
                    selectedGenres={selectedGenres}
                    pageChangeHandler={pageChangeHandler}
                />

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