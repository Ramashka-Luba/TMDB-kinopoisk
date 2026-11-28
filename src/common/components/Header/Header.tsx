import s from './Header.module.css'
import {Path} from "@/common/routing/Path";
import {NavLink} from "react-router";
import logo from './../../../../src/assets/logo.svg'
import {ButtonNavLink} from "@/common/components/Button/ButtonNavLink/ButtonNavLink";
import {NAVIGATION} from "@/common/constants";
import {Button} from "@/common/components/Button/Button";
import {useAppDispatch} from "@/common/hooks/useAppDispatch";
import {useAppSelector} from "@/common/hooks/useAppSelector";
import {changeThemeModeAC, selectThemeMode} from "@/app/model/app-slise";

export const Header = () => {
    const dispatch = useAppDispatch()
    const themeMode = useAppSelector(selectThemeMode)

    const changeThemeModeHandler = () => {
        dispatch(changeThemeModeAC({themeMode: themeMode === 'light' ? 'dark' : 'light'}))
    }

    return (
        <header className={s.header}>
            <div className={s.container}>
                <NavLink to={Path.Main}>
                    <img className={s.logo} src={logo} alt="MTDB logo"/>
                </NavLink>
                <nav className={s.nav}>
                    {NAVIGATION.map(item => (
                        <ButtonNavLink key={item.to} to={item.to} title={item.label}/>
                    ))}
                </nav>

                <Button
                    title={themeMode === 'light' ? '🌙' : '☀️'}
                    type='button'
                    onClick={changeThemeModeHandler}
                    classType
                />
            </div>
        </header>
    );
};