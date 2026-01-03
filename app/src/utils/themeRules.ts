export function getThemeForDate(date: Date = new Date()): string | null {
    const month = date.getMonth(); // 0-indexed (0 = Jan, 11 = Dec)

    // Christmas: All of December
    if (month === 11) {
        return 'theme-christmas';
    }

    return null;
}
