import { defineConfig } from 'umi';

export default defineConfig({
  favicon: 'favicon.png',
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
    {
      path: '/',
      redirect: '/home',
      exact: true,
    },
    {
      component: '@/pages/index',
      routes: [
        { path: '/we', component: '@/pages/we/index' },
        { path: '/home', component: '@/pages/home/index' },
      ],
    },
  ],
  fastRefresh: {},
});
