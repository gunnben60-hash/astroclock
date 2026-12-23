import de from "./locales/de.js";
import en from "./locales/en.js";
import cs from "./locales/cs.js";
import fr from "./locales/fr.js";
import sk from "./locales/sk.js";
import es from "./locales/es.js";
import ru from "./locales/ru.js";
import ar from "./locales/ar.js";
import pl from "./locales/pl.js";
import it from "./locales/it.js";

const translations = { de, en, cs, fr, sk, es, ru, ar, pl, it };
const FALLBACK_LANGUAGE = "de";

export function resolveBrowserLocale(languages = []) {
  for (const languageTag of languages) {
    if (typeof languageTag !== "string") continue;
    const language = languageTag.split("-")[0].toLowerCase();
    if (translations[language]) {
      return { language, intlLocale: languageTag };
    }
  }
  return { language: FALLBACK_LANGUAGE, intlLocale: "de-DE" };
}

function getBrowserLanguages() {
  const browserNavigator = globalThis.navigator;
  if (!browserNavigator) return [];
  return browserNavigator.languages?.length
    ? [...browserNavigator.languages]
    : [browserNavigator.language];
}

export const browserLocale = resolveBrowserLocale(getBrowserLanguages());
export const activeLocale = browserLocale.language;
export const intlLocale = browserLocale.intlLocale;

function getTranslation(language, key) {
  return key.split(".").reduce((value, part) => value?.[part], translations[language]);
}

export function t(key, values = {}) {
  let value = getTranslation(activeLocale, key)
    ?? getTranslation(FALLBACK_LANGUAGE, key)
    ?? key;
  for (const [name, replacement] of Object.entries(values)) {
    value = value.replaceAll(`{${name}}`, String(replacement));
  }
  return value;
}

export function applyTranslations(root = document) {
  root.documentElement?.setAttribute("lang", activeLocale);
  root.documentElement?.setAttribute("dir", activeLocale === "ar" ? "rtl" : "ltr");
  root.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  root.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
  });
  root.querySelectorAll("[data-i18n-title]").forEach((element) => {
    element.setAttribute("title", t(element.dataset.i18nTitle));
  });
}
