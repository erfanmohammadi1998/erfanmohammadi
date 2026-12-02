import { useLanguage } from './LanguageContext'
import { v2Copy } from './v2'
export function useV2() { return v2Copy(useLanguage().lang) }
