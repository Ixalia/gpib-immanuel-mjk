'use client';

import { useEffect } from 'react';
import { getThemeForDate } from '@/utils/themeRules';

export default function ThemeManager() {
    useEffect(() => {
        const theme = getThemeForDate();
        const root = document.documentElement;

        // Clean up existing theme classes (assume they start with 'theme-')
        root.classList.forEach((cls) => {
            if (cls.startsWith('theme-')) {
                root.classList.remove(cls);
            }
        });

        if (theme) {
            root.classList.add(theme);
        }
    }, []);

    return null;
}
