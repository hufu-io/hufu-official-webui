import { defineConfig } from 'umi';

export default defineConfig({
  favicon: '16_q.png',
  title: 'APLink',

  nodeModulesTransform: {
    type: 'none',
  },
  locale: {
    default: 'en-US',
    antd: true,
    baseNavigator: false,
    baseSeparator: '-',
  },
  routes: [
    { exact: true, path: '/', redirect: '/home' },
    {
      path: '/',
      component: '@/pages/index',
      routes: [
        { exact: true, path: '/we', component: '@/pages/we/index' },
        { exact: true, path: '/home', component: '@/pages/home/index' },
      ],
    },
  ],
  fastRefresh: {},
});
