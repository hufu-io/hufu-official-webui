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
  proxy: {
    '/api': {
      target: 'https://m-ap.ambt.art/api/pptoken/v1/',
      changeOrigin: true,
      pathRewrite: { '^/api': '' },
    },
  },
  routes: [
    {
      component: '@/pages/index',
      routes: [
        { path: '/we', component: '@/pages/we/index' },
        { path: '/home', component: '@/pages/home/index' },
      ],
    },
    {
      path: '/noticeCenter',
      // component: '@/pages/noticeCenter/index',
      redirect: '/noticeCenter/list',
      exact: true,
      // routes: [
      //   { path: '/noticeCenter', redirect: '/noticeCenter/list' },
      //   { exact: true, path: '/noticeCenter/list', component: '@/pages/noticeCenter/list/index' },
      //   { exact: true, path: '/noticeCenter/details', component: '@/pages/noticeCenter/details/index' },
      // ],
    },
    {
      component: '@/pages/noticeCenter/index',
      routes: [
        {
          path: '/noticeCenter/list',
          component: '@/pages/noticeCenter/list/index',
        },
        {
          path: '/noticeCenter/details',
          component: '@/pages/noticeCenter/details/index',
        },
      ],
    },
    {
      path: '/',
      redirect: '/home',
      exact: true,
    },
  ],
  fastRefresh: {},
});
