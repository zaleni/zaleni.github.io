export type Locale = "zh" | "en";

export const localePath = (locale: Locale) => locale === "zh" ? "/" : "/en.html";

export const localeTag = (locale: Locale) => locale === "zh" ? "zh-CN" : "en";
