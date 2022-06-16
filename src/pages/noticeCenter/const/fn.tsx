// 时间过滤器
export const timeFilter = (time: string) => {
  const date = time.slice(0, time.indexOf('T')).split('-').join('/');
  const H_M = time.slice(time.indexOf('T') + 1, time.indexOf('Z'));
  return `${date}    ${H_M}`;
};
