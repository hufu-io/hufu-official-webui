export default [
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
];
