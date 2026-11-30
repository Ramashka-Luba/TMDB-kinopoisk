import s from "./FilterSelect.module.css";
import type {ChangeEvent} from "react";
import {changeSortAC} from "@/features/movies/api/filter-slise";
import type {SortBy} from "@/features/movies/api/moviesApi.type";
import {useAppDispatch} from "@/common/hooks/useAppDispatch";

type Props = {
    pageChangeHandler: (page: number) => void
    sortSelect: SortBy
}

export const FilterSelect = ({pageChangeHandler, sortSelect}: Props) => {
    const dispatch = useAppDispatch()


    const sortChangeHandler = (e: ChangeEvent<HTMLSelectElement>) => {
        dispatch(changeSortAC({sortBy: e.currentTarget.value as SortBy}))
        pageChangeHandler(1);
    }

    return (
        <div className={s.container}>
            <label>Sort by</label>
            <select
                className={s.select}
                onChange={sortChangeHandler}
                value={sortSelect}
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
    )
}