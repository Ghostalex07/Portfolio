import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { content, languages } from "../content";
import type { Content, Language } from "../content/types";

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Content;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "lang";

function isLanguage(value: string | null): value is Language {
  return value === "es" || value === "en";
}

function detectLanguage(): Language {
  if (typeof window === "undefined") return "es";

  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (isLanguage(fromUrl)) return fromUrl;

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isLanguage(stored)) return stored;
  } catch {
    /* storage may be unavailable */
  }

  return navigator.language.toLowerCase().startsWith("es") ? "es" : "en";
}

function syncDocument(lang: Language) {
  const t = content[lang];
  document.documentElement.lang = lang;
  document.title = t.meta.title;

  const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (description) description.content = t.meta.description;

  const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
  if (ogTitle) ogTitle.content = t.meta.title;

  const ogDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
  if (ogDescription) ogDescription.content = t.meta.description;

  const ogLocale = document.querySelector<HTMLMetaElement>('meta[property="og:locale"]');
  if (ogLocale) ogLocale.content = t.meta.ogLocale;

  const ogAlternate = document.querySelector<HTMLMetaElement>(
    'meta[property="og:locale:alternate"]',
  );
  if (ogAlternate) ogAlternate.content = lang === "es" ? "en_US" : "es_ES";

  const twitterTitle = document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]');
  if (twitterTitle) twitterTitle.content = t.meta.title;

  const twitterDescription = document.querySelector<HTMLMetaElement>(
    'meta[name="twitter:description"]',
  );
  if (twitterDescription) twitterDescription.content = t.meta.description;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(detectLanguage);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage may be unavailable */
    }

    const url = new URL(window.location.href);
    url.searchParams.set("lang", next);
    window.history.replaceState({}, "", url);
  }, []);

  useEffect(() => {
    syncDocument(lang);
  }, [lang]);

  const value = useMemo(
    () => ({ lang, setLang, t: content[lang] }),
    [lang, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export { languages };
