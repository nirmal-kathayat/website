import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type ThemeId = "dark" | "white";

export interface Theme {
    id: ThemeId;
    name: string;
    isLight?: boolean;
}

export const themes: Theme[] = [
    { id: "dark",  name: "Dark"  },
    { id: "white", name: "Light", isLight: true },
];

interface ThemeContextValue {
    theme: Theme;
    setTheme: (id: ThemeId) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
    theme: themes[0],
    setTheme: () => {},
});

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
    const [themeId, setThemeId] = useState<ThemeId>(() => {
        const saved = localStorage.getItem("portfolio-theme") as ThemeId;
        // Light is the default first impression for recruiters; dark remains a toggle
        return (["dark", "white"] as ThemeId[]).includes(saved) ? saved : "white";
    });

    const theme = themes.find((t) => t.id === themeId) ?? themes[0];

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", themeId);
        localStorage.setItem("portfolio-theme", themeId);
    }, [themeId]);

    return (
        <ThemeContext.Provider value={{ theme, setTheme: setThemeId }}>
            {children}
        </ThemeContext.Provider>
    );
};
