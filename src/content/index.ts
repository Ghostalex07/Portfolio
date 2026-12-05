import { en } from "./en";
import { es } from "./es";
import type { Content, Language } from "./types";

export const languages = ["es", "en"] as const;

export const content: Record<Language, Content> = { es, en };
