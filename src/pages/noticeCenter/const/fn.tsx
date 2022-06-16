import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
dayjs.extend(utc);
const DATE_TIME_FORMAT = 'YYYY/MM/DD HH:mm:ss';
// 时间过滤器
export const timeFilter = (time: string) => {
  const date = time.slice(0, time.indexOf('T')).split('-').join('/');
  const H_M = time.slice(time.indexOf('T') + 1, time.indexOf('Z'));
  return `${date}    ${H_M}`;
};

export function formatUtcString(utcStirng: string) {
  const format = DATE_TIME_FORMAT;
  return dayjs.utc(utcStirng).format(format);
}
