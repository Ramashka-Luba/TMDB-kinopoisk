import {useAppSelector} from "@/common/hooks/useAppSelector";
import {selectFavorites} from "@/features/movies/api/movie-slice";
import {ItemMovies} from "@/features/movies/ui/components/ItemMovies/ItemMovies";
import s from './FavoritesPage.module.css'

export const FavoritesPage = () => {
    const favorites = useAppSelector(selectFavorites)

    return (
        <div>
            <h2>Favorites</h2>
            {favorites.length === 0 && <div className={s.text}>Add movies to favorites to see them on this page.</div>}
            <div className={s.container}>
                {favorites && favorites.map(favorite => (
                    <ItemMovies
                        key={favorite.id}
                        id={favorite.id}
                        title={favorite.title}
                        bgUrl={favorite.poster_path}
                        rating={favorite.vote_average}
                    />
                ))}
            </div>
        </div>
    );
};
