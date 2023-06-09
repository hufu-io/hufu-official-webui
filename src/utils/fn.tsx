import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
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
