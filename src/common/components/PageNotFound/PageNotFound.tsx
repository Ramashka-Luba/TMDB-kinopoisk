import s from './PageNotFound.module.css'
import {Button} from "@/common/components/Button/Button";
import {Path} from "@/common/routing/Path";

export const PageNotFound = () => {
    return (
        <div className={s.container}>
            <h1 className={s.title}>404</h1>
            <h2 className={s.subtitle}>page not found</h2>
            <Button title={'Main'} buttonType={'link'} to={Path.Main}/>
        </div>
    );
};