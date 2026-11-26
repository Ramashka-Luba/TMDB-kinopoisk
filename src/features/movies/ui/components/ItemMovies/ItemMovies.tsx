import s from './ItemMovies.module.css'
import {NavLink} from "react-router";
import imageIcon from '../../../../../assets/imageIcon.svg'
import {Rating} from "@/features/movies/ui/components/Rating/Rating";
import {useAppDispatch} from "@/common/hooks/useAppDispatch";
import {useAppSelector} from "@/common/hooks/useAppSelector";
import {selectFavorites, toggleFavoritesAC} from "@/features/movies/api/movie-slice";

type Props = {
    id: number
    title: string
    bgUrl: string | null
    rating: number
}

export const ItemMovies = ({id, title, bgUrl, rating}: Props ) => {
    const dispatch = useAppDispatch();
    const favorites = useAppSelector(selectFavorites)

    const isFavorite = favorites.some((movie) => movie.id === id)
    const posterSrc = bgUrl ? `https://image.tmdb.org/t/p/original/${bgUrl}` : imageIcon

    const onClickHandler = () => {
        dispatch(toggleFavoritesAC({
            id,
            title,
            poster_path: bgUrl,
            vote_average: rating
        }))
    }

    return (
        <div className={s.item}>
            <div className={s.poster}>
                <NavLink to={`/movie/${id}`}>
                    <img className={s.image} src={posterSrc} alt="image movi"/>
                </NavLink>
                <button
                    className={`${s.btn} ${isFavorite ? s.activeBtn : ''}`}
                    onClick={onClickHandler}
                >
                    <svg className={s.icon} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 5.58611L12.293 5.29311C13.2808 4.33251 14.607 3.79935 15.9848 3.80897C17.3627 3.81858 18.6813 4.37018 19.6556 5.34448C20.6299 6.31877 21.1815 7.63744 21.1911 9.01526C21.2008 10.3931 20.6676 11.7193 19.707 12.7071L12.707 19.7071C12.5195 19.8946 12.2652 19.9999 12 19.9999C11.7348 19.9999 11.4805 19.8946 11.293 19.7071L4.29299 12.7071C3.33239 11.7193 2.79923 10.3931 2.80884 9.01526C2.81846 7.63744 3.37006 6.31877 4.34435 5.34448C5.31865 4.37018 6.63731 3.81858 8.01514 3.80897C9.39297 3.79935 10.7192 4.33251 11.707 5.29311L12 5.58611Z"/>
                    </svg>
                </button>
                <div className={s.rating}>
                    <Rating rating={rating}/>
                </div>
            </div>

            <NavLink className={s.titleLink} to={`/movie/${id}`}>{title}</NavLink>
        </div>
    );
};