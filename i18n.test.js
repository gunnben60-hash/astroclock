import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolveBrowserLocale } from "./src/i18n.js";
import de from "./src/locales/de.js";
import en from "./src/locales/en.js";
import cs from "./src/locales/cs.js";
import fr from "./src/locales/fr.js";
import sk from "./src/locales/sk.js";
import es from "./src/locales/es.js";
import ru from "./src/locales/ru.js";
import ar from "./src/locales/ar.js";
import pl from "./src/locales/pl.js";
import it from "./src/locales/it.js";

function getKeys(value, prefix = "") {
  return Object.entries(value).flatMap(([key, child]) => {
    const nextPrefix = prefix ? `${prefix}.${key}` : key;
    return typeof child === "object"
      ? getKeys(child, nextPrefix)
      : [nextPrefix];
  });
}

test("Browser-Sprache wird gegen lokale Übersetzungen aufgelöst", () => {
  assert.deepEqual(resolveBrowserLocale(["en-US", "de-DE"]), {
    language: "en",
    intlLocale: "en-US",
  });
  assert.deepEqual(resolveBrowserLocale(["cs-CZ", "de-DE"]), {
    language: "cs",
    intlLocale: "cs-CZ",
  });
  assert.deepEqual(resolveBrowserLocale(["fr-FR", "de-DE"]), {
    language: "fr",
    intlLocale: "fr-FR",
  });
  assert.deepEqual(resolveBrowserLocale(["sk-SK", "de-DE"]), {
    language: "sk",
    intlLocale: "sk-SK",
  });
  assert.deepEqual(resolveBrowserLocale(["es-ES", "de-DE"]), {
    language: "es",
    intlLocale: "es-ES",
  });
  assert.deepEqual(resolveBrowserLocale(["ru-RU", "de-DE"]), {
    language: "ru",
    intlLocale: "ru-RU",
  });
  assert.deepEqual(resolveBrowserLocale(["ar-SA", "de-DE"]), {
    language: "ar",
    intlLocale: "ar-SA",
  });
  assert.deepEqual(resolveBrowserLocale(["pl-PL", "de-DE"]), {
    language: "pl",
    intlLocale: "pl-PL",
  });
  assert.deepEqual(resolveBrowserLocale(["it-IT", "de-DE"]), {
    language: "it",
    intlLocale: "it-IT",
  });
  assert.deepEqual(resolveBrowserLocale(["fr-FR"]), {
    language: "fr",
    intlLocale: "fr-FR",
  });
});

test("alle Übersetzungen haben dieselben Schlüssel", () => {
  assert.deepEqual(getKeys(en).sort(), getKeys(de).sort());
  assert.deepEqual(getKeys(cs).sort(), getKeys(de).sort());
  assert.deepEqual(getKeys(fr).sort(), getKeys(de).sort());
  assert.deepEqual(getKeys(sk).sort(), getKeys(de).sort());
  assert.deepEqual(getKeys(es).sort(), getKeys(de).sort());
  assert.deepEqual(getKeys(ru).sort(), getKeys(de).sort());
  assert.deepEqual(getKeys(ar).sort(), getKeys(de).sort());
  assert.deepEqual(getKeys(pl).sort(), getKeys(de).sort());
  assert.deepEqual(getKeys(it).sort(), getKeys(de).sort());
});

test("alle statischen Übersetzungsschlüssel sind vorhanden", () => {
  const html = readFileSync(new URL("./astroclock.html", import.meta.url), "utf8");
  const keys = [...html.matchAll(/data-i18n(?:-aria-label|-title)?="([^"]+)"/g)]
    .map((match) => match[1]);
  const deKeys = getKeys(de);
  const enKeys = getKeys(en);
  const csKeys = getKeys(cs);
  const frKeys = getKeys(fr);
  const skKeys = getKeys(sk);
  const esKeys = getKeys(es);
  const ruKeys = getKeys(ru);
  const arKeys = getKeys(ar);
  const plKeys = getKeys(pl);
  const itKeys = getKeys(it);
  keys.forEach((key) => {
    assert.ok(deKeys.includes(key), `Fehlender deutscher Schlüssel: ${key}`);
    assert.ok(enKeys.includes(key), `Fehlender englischer Schlüssel: ${key}`);
    assert.ok(csKeys.includes(key), `Fehlender tschechischer Schlüssel: ${key}`);
    assert.ok(frKeys.includes(key), `Fehlender französischer Schlüssel: ${key}`);
    assert.ok(skKeys.includes(key), `Fehlender slowakischer Schlüssel: ${key}`);
    assert.ok(esKeys.includes(key), `Fehlender spanischer Schlüssel: ${key}`);
    assert.ok(ruKeys.includes(key), `Fehlender russischer Schlüssel: ${key}`);
    assert.ok(arKeys.includes(key), `Fehlender arabischer Schlüssel: ${key}`);
    assert.ok(plKeys.includes(key), `Fehlender polnischer Schlüssel: ${key}`);
    assert.ok(itKeys.includes(key), `Fehlender italienischer Schlüssel: ${key}`);
  });
});
