export default [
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
  //404页面未启用
  //{ path: '/404', component: '@/pages/404/index' },
  {
    path: '/',
    component: '@/pages/index',
    routes: [
      { exact: true, path: '/', redirect: '/home' },
      { exact: true, path: '/we', component: '@/pages/we/index' },
      { exact: true, path: '/home', component: '@/pages/home/index' },
      { exact: true, path: '/notice', component: '@/pages/notice/index' },
      {
        exact: true,
        path: '/noticeDetail/:id',
        component: '@/pages/noticeDetail/index',
      },
      //如果想启用404页面把下面的重定向路径变更为 /404
      { path: '*', redirect: '/home' },
    ],
  },
];
