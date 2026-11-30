import s from './GenreCheckbox.module.css'
import {useGetMovieByGenreQuery} from "@/features/movies/api/moviesApi";
import {useAppDispatch} from "@/common/hooks/useAppDispatch";
import {toggleGenresAC} from "@/features/movies/api/filter-slise";

type Props = {
    selectedGenres: number[]
    pageChangeHandler: (page: number) => void
}

export const GenreCheckbox = ({selectedGenres, pageChangeHandler}: Props) => {
    const dispatch = useAppDispatch()
    const {data} = useGetMovieByGenreQuery()

    const genresChangeHandler = (genreId: number) => {
        dispatch(toggleGenresAC({genreId}))
        pageChangeHandler(1);
    }

    return (
        <div className={s.container}>
            {data?.genres.map(genre => (
                <div>
                    <input
                        className={s.btnCheckbox}
                        type="checkbox"
                        id={`${genre.id}`}
                        checked={selectedGenres.includes(genre.id)}
                        onChange={() => genresChangeHandler(genre.id)}
                    />
                    <label
                        className={s.btnLabel}
                        htmlFor={`${genre.id}`}>
                        {genre.name}
                    </label>
                </div>
            ))}
        </div>
    )
}