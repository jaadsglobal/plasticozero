import es from './es';
import en from './en';
import type {Locale} from './routes';
export const dictionaries={es,en};
export const getCopy=(lang:Locale)=>dictionaries[lang];
