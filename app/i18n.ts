export type Locale = "zh" | "en";

export const localePath = (locale: Locale) => locale === "zh" ? "/" : "/en/";

export const localeTag = (locale: Locale) => locale === "zh" ? "zh-CN" : "en";
