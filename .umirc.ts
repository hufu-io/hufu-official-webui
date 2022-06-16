import { defineConfig, Route } from 'umi';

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
    { exact: true, path: '/', redirect: '/home' },
    {
      path: '/noticeCenter',
      component: '@/pages/noticeCenter/index',
      routes: [
        { path: '/noticeCenter', redirect: '/noticeCenter/list', exact: true },
        {
          exact: true,
          path: '/noticeCenter/list',
          component: '@/pages/noticeCenter/list/index',
        },
        {
          exact: true,
          path: '/noticeCenter/details/:id',
          component: '@/pages/noticeCenter/details/index',
        },
      ],
    },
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
