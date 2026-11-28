import {createSlice} from "@reduxjs/toolkit";

export type ThemeMode = "dark" | "light"

// Хелпер для начальной загрузки из localStorage
const themeModeStorage = (): ThemeMode => {
    try {
        const stored = localStorage.getItem("themeMode");
        return stored ? JSON.parse(stored) : 'light';
    } catch {
        return 'light';
    }
}

export const appSlice = createSlice({
    name: "app",
    initialState: {
        themeMode: themeModeStorage()
    },
    selectors: {
        selectThemeMode: (state) => state.themeMode,
    },
    reducers: (create) => ({
        changeThemeModeAC: create.reducer<{ themeMode: ThemeMode }>((state, action) => {
            state.themeMode = action.payload.themeMode

            localStorage.setItem('themeMode', JSON.stringify(state.themeMode))
        })
    }),
})

export const { selectThemeMode } = appSlice.selectors
export const { changeThemeModeAC } = appSlice.actions
export const appReducer = appSlice.reducer

