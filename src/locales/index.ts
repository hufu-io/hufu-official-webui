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
import {siteConfig} from "@/config/site";

const rawLang = navigator.language;

// 统一语言映射表
const langAliasMap: Record<string, string> = {
    "zh": "zh-HK",
    "zh-CN": "zh-HK",
    "zh-TW": "zh-HK",
    "zh-SG": "zh-SG", // 注意：zh-SG 是受支持的 key，映射应保留
    "en-US": "en",
};

// 获取语言 key 列表
const languageKeys = Object.keys(siteConfig.languagesOption);

// 应用映射
let defaultLang = langAliasMap[rawLang] || rawLang;

// fallback：不支持的语言 → en
if (!languageKeys.includes(defaultLang)) {
    defaultLang = "en";
}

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
        fallbackLng: defaultLang, // 默认语言
        // lng: navigator.language, // 默认语言
        debug: true, // 开启调试模式
        interpolation: {
            escapeValue: false, // React 已经安全转义
        },
        detection: {
            order: ["localStorage", defaultLang], // 先检查 localStorage，再检查浏览器语言
            caches: ["localStorage"], // 语言设置存储在 localStorage
        },
    });

export default i18n;
