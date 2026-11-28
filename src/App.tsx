import './App.module.css'
import {Routing} from "@/common/routing/Routing";
import {Header} from "@/common/components/Header/Header";
import s from './App.module.css'
import {ScrollToTop} from "@/common/components/ScrollToTop/ScrollToTop";
import {Footer} from "@/common/components/Footer/Footer";
import {ToastContainer} from "react-toastify";
import {useGlobalLoading} from "@/common/hooks";
import {LinearProgress} from "@/common/components/LinearProgress/LinearProgress";
import {useAppSelector} from "@/common/hooks/useAppSelector";
import {selectThemeMode} from "@/app/model/app-slise";
import {useEffect} from "react";

function App() {
    const isGlobalLoading = useGlobalLoading()

    const themeMode = useAppSelector(selectThemeMode)

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", themeMode);
    }, [themeMode]);

    return (
        <div className={s.app}>
            <Header/>
            {isGlobalLoading && <LinearProgress/>}
            <div className={s.main}>
                <ScrollToTop/>
                <Routing/>
            </div>
            <Footer/>
            <ToastContainer/>
        </div>
    )
}

export default App
