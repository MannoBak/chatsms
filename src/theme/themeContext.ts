import React, { useContext, useMemo, useState, createContext } from 'react'
import { useColorScheme } from 'react-native';
import { palettes, ThemeName, Colors } from './tokens';

type Themepreference = 'system' | ThemeName;

type ThemeValue = {
    name: ThemeName;
    colors: Colors;
    preference: Themepreference;
    setPreference: (p: Themepreference) => void;
}

const ThemeContext = createContext<ThemeValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const system = useColorScheme();
    const [preference, setPreference] = useState<Themepreference>('system');
    const name: ThemeName = preference === 'system' ? (system === 'dark' ? 'dark' : 'ligth') : preference


const value =  useMemo (
    () => ({ name, colors : palettes[name] as Colors , preference , setPreference} ),
    [name,preference]
)

    return React.createElement(ThemeContext.Provider, { value }, children);
}

export function useTheme() : ThemeValue {
    const uset = useContext(ThemeContext);
    if(!uset){ throw new Error('useTheme must be used within a ThemeProvider');}
    return uset;
}