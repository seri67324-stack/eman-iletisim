import ar from './ar';
import tr from './tr';

const dictionaries = { ar, tr };

export const getDictionary = (locale) => dictionaries[locale] || dictionaries.ar;
export const isLocale = (l) => l === 'ar' || l === 'tr';
