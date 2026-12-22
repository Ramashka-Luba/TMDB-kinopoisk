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
import {useState} from "react";

export const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const dispatch = useAppDispatch()
    const themeMode = useAppSelector(selectThemeMode)

    const changeThemeModeHandler = () => {
        dispatch(changeThemeModeAC({themeMode: themeMode === 'light' ? 'dark' : 'light'}))
    }

    const toggleMenuHandler = () => setIsMenuOpen(prev => !prev)
    const closeMenuHandler = () => setIsMenuOpen(false)

    return (
        <header className={s.header}>
            <div className={s.container}>
                <NavLink to={Path.Main}>
                    <img className={s.logo} src={logo} alt="MTDB logo"/>
                </NavLink>
                <nav className={`${s.nav} ${isMenuOpen ? s.navOpen : ''}`}>
                    {NAVIGATION.map(item => (
                        <div key={item.to} onClick={closeMenuHandler}>
                            <ButtonNavLink to={item.to} title={item.label}/>
                        </div>
                    ))}
                </nav>

                <Button
                    title={themeMode === 'light' ? '🌙' : '☀️'}
                    type='button'
                    onClick={changeThemeModeHandler}
                    classType
                />

                <button
                    type="button"
                    className={`${s.burger} ${isMenuOpen ? s.burgerOpen : ''}`}
                    onClick={toggleMenuHandler}
                    aria-label="Toggle navigation menu"
                    aria-expanded={isMenuOpen}
                >
                    <span />
                    <span />
                    <span />
                </button>
            </div>
        </header>
    );
};