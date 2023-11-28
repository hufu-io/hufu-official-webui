import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import { getLocale, setLocale } from 'umi';

dayjs.extend(utc);
const DATE_TIME_FORMAT = 'YYYY/MM/DD HH:mm:ss';
// 时间过滤器
export function formatUtcString(utcStirng: string) {
  const format = DATE_TIME_FORMAT;
  return dayjs.utc(utcStirng).format(format);
}
// 通用组件合并className
export const getComClassName = (
  comClassName: string,
  externalClassName?: any,
) => {
  let classNames = [comClassName];
  Array.isArray(externalClassName)
    ? (classNames = classNames.concat(externalClassName))
    : classNames.push(externalClassName);
  return classNames.join(' ');
};

// 获取aplink默认语言
export const APLinkLang: string | undefined = (() => {
  const userAgent = window.navigator.userAgent;
  const fromAppIndex = userAgent.toLowerCase().indexOf('{"aplink"');
  try {
    if (fromAppIndex > -1) {
      const len = userAgent.length;
      const fromAppJson = JSON.parse(userAgent.substring(fromAppIndex, len));
      if (fromAppJson.Lang) {
        const langFromApp = fromAppJson.Lang.replace('_', '-');
        return langFromApp.toLowerCase();
      }
    }
  } catch (error) {
    console.log(error);
    return getLocale();
  }
})();
export const defaultLangLists = [
  {
    label: 'all',
    value: 'en-US',
    key: '0',
  },
  {
    label: '中文',
    value: 'zh-CN',
    key: '1',
  },
  {
    label: '英文',
    value: 'en-US',
    key: '2',
  },
  {
    label: '老挝',
    value: 'lao_u',
    key: '3',
  },
];

// 处理语言
export const getLangIndex = (lang: string) => {
  let langIndex = 2;
  /^en\w?/.test(lang) && (langIndex = 2);
  /^zh\w?/.test(lang) && (langIndex = 1);
  const langObj = defaultLangLists[langIndex];
  return {
    langIndex: langIndex,
    langObj,
    lang: langObj.value,
  };
};

// 初始化项目国际化语言
export const initLocaleLanguage = () => {
  let lan = APLinkLang ? APLinkLang : getLocale();
  const { lang } = getLangIndex(lan) ?? lan;
  setLocale(lang);
  return lan;
};
