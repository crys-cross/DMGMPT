import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  fallbackLng: "en",
  lng: "en", // Default language, might be overridden by provider
  resources: {
    en: {
      translation: require("../../locales/en/translation.json"),
    },
    zh: {
      translation: require("../../locales/zh/translation.json"),
    },
  },
  interpolation: {
    escapeValue: false,
  },
  react: {
    useSuspense: false,
  },
});

export default i18n;
