import i18n from "i18next";
import {initReactI18next} from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import en from "./en.json";
import zh from "./zh.json";
import es from "./es.json";
import fr from "./fr.json";
import ja from "./ja.json";
import ko from "./ko.json";
import zh_HK from "./zh_HK.json";

let defaultLange = navigator.language;

if (navigator.language === "zh") {
    defaultLange = "zh-HK";
}
if (navigator.language === "zh-CN") {
    defaultLange = "zh-HK";
}
if (navigator.language === "zh-TW") {
    defaultLange = "zh-HK";
}
if (navigator.language === "en-US") {
    defaultLange = "en";
}
if (
    !["en", "zh-CN", "zh-HK", "es", "fr", "ja", "ko", "zh-SG"].includes(
        defaultLange,
    )
) {
    defaultLange = "en";
}
console.log("language:", navigator.language);
i18n
    .use(LanguageDetector) // 自动检测用户语言
    .use(initReactI18next) // 绑定 react-i18next
    .init({
        resources: {
            en: {translation: en},
            "zh-CN": {translation: zh},
            "zh-HK": {
                translation: zh_HK,
            },
            "zh": {
                translation: zh,
            },
            "zh-SG": {
                translation: zh,
            },
            es: {translation: es},
            fr: {translation: fr},
            ja: {translation: ja},
            ko: {translation: ko},
        },
        fallbackLng: defaultLange, // 默认语言
        // lng: navigator.language, // 默认语言
        debug: true, // 开启调试模式
        interpolation: {
            escapeValue: false, // React 已经安全转义
        },
        detection: {
            order: ["localStorage", defaultLange], // 先检查 localStorage，再检查浏览器语言
            caches: ["localStorage"], // 语言设置存储在 localStorage
        },
    });

export default i18n;
