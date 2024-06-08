import axios from 'axios';
import { getLocale } from 'umi';

const fetch = axios.create({
  baseURL: process.env.H5_BASE_URL,
  // withCredentials: true,
});

// 添加请求拦截器
fetch.interceptors.request.use(
  (config: any) => {
    config.headers['lang'] = getLocale();
    return config;
  },
  (error) =>
    // 对请求错误做些什么
    Promise.reject(error),
);

// 添加响应拦截器
fetch.interceptors.response.use(
  (response) => {
    const data: any = response.data;
    if (data.code) {
      if ([200].includes(data.code)) {
        // 正常请求返回
      } else {
        console.log(data.msg || data.code);
      }
    }
    return data;
  },
  (error) => {
    const { data } = error.response || {};
    if (data) {
      if (data.code) {
        console.log(data.code);
      }
      // 为了不被阻断
      return Promise.resolve(data);
    }
    return Promise.reject(error);
  },
);

export default fetch;
