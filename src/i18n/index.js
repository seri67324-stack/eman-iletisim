import ar from './ar';
import tr from './tr';
import { extraAr, extraTr } from './extra';

const dictionaries = { ar: { ...ar, ...extraAr }, tr: { ...tr, ...extraTr } };

export const getDictionary = (locale) => dictionaries[locale] || dictionaries.ar;
export const isLocale = (l) => l === 'ar' || l === 'tr';
