import s from "./RatingSlider.module.css";
import type {ChangeEvent} from "react";
import {changeRatingAC} from "@/features/movies/api/filter-slise";
import {useAppDispatch} from "@/common/hooks/useAppDispatch";

type Props = {
    minVal: number;
    maxVal: number;
    pageChangeHandler: (page: number) => void;
};

export const RatingSlider = ({minVal, maxVal, pageChangeHandler}: Props) => {
    const dispatch = useAppDispatch()

    const min = 0;
    const max = 10;
    const step = 0.1;

    const changeRating = (min: number, max: number) => {
        dispatch(changeRatingAC({min, max}));
        pageChangeHandler(1);
    }

    const MinChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
        // Не даем левому ползунку зайти правее правого
        const value = Math.min(Number(e.target.value), maxVal - step);
        changeRating(Number(value.toFixed(1)), maxVal);
    };

    const MaxChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
        // Не даем правому ползунку зайти левее левого
        const value = Math.max(Number(e.target.value), minVal + step);
        changeRating(minVal, Number(value.toFixed(1)));
    };

    // Вычисляем проценты для синей полоски между ползунками
    const minPercent = ((minVal - min) / (max - min)) * 100;
    const maxPercent = ((maxVal - min) / (max - min)) * 100;

    return (
        <div className={s.container}>
            <div className={s.header}>
                <span className={s.title}>Rating</span>
                <span className={s.values}>
                    {minVal.toFixed(1)} - {maxVal.toFixed(1)}
                </span>
            </div>

            <div className={s.sliderWrapper}>
                {/* Серая фоновая линия */}
                <div className={s.track}/>
                {/* Синяя активная полоса между ползунками */}
                <div
                    className={s.range}
                    style={{
                        left: `${minPercent}%`,
                        width: `${maxPercent - minPercent}%`,
                    }}
                />

                {/* Левый ползунок */}
                <input
                    type="range"
                    min={min}
                    max={max}
                    step={step}
                    value={minVal}
                    onChange={MinChangeHandler}
                    className={`${s.thumb} ${s.thumbLeft}`}
                />

                {/* Правый ползунок */}
                <input
                    type="range"
                    min={min}
                    max={max}
                    step={step}
                    value={maxVal}
                    onChange={MaxChangeHandler}
                    className={`${s.thumb} ${s.thumbRight}`}
                />
            </div>
        </div>
    );
};
