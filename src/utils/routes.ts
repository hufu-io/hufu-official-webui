export default [
  {
    path: '/noticeCenter',
    component: '@/pages/noticeCenter/index',
    routes: [
      { path: '/noticeCenter', redirect: '/noticeCenter/list', exact: true },
      {
        exact: true,
        path: 'list',
        component: '@/pages/noticeCenter/list/index',
      },
      {
        exact: true,
        path: 'details/:id',
        component: '@/pages/noticeCenter/details/index',
      },
      {
        exact: true,
        path: 'userAgreement',
        component: '@/pages/noticeCenter/userAgreement/index',
      },
    ],
  },
  {
    path: '/helpCenter',
    component: '@/pages/helpCenter/index',
    routes: [
      { path: '/helpCenter', redirect: '/helpCenter/list', exact: true },
      {
        exact: true,
        path: 'list',
        component: '@/pages/helpCenter/list/index',
      },
      {
        exact: true,
        path: 'detail/:id',
        component: '@/pages/helpCenter/detail/index',
      },
      {
        exact: true,
        path: 'phoneIntroduce',
        component: '@/pages/helpCenter/phoneIntroduce',
      },
      {
        exact: true,
        path: 'safetyWarning',
        component: '@/pages/helpCenter/safetyWarning/index',
      },
      {
        exact: true,
        path: 'multisigWallet',
        component: '@/pages/helpCenter/multisigWallet/index',
      },
      {
        exact: true,
        path: 'segregatedWitness',
        component: '@/pages/helpCenter/segregatedWitness/index',
      },
      {
        exact: true,
        path: 'codeWallet',
        component: '@/pages/helpCenter/codeWallet/index',
      },
      {
        exact: true,
        path: 'tronDetail',
        component: '@/pages/helpCenter/tronDetail/index',
      },
      {
        exact: true,
        path: 'protocolEIP1559',
        component: '@/pages/helpCenter/protocolEIP1559/index',
      },
    ],
  },
  {
    path: '/',
    component: '@/layouts/index',
    routes: [
      { exact: true, path: '/', redirect: '/home' },
      { exact: true, path: 'we', component: '@/pages/we/index' },
      { exact: true, path: 'home', component: '@/pages/home/index' },
      { exact: true, path: 'notice', component: '@/pages/notice/index' },
      {
        exact: true,
        path: '/noticeDetail/:id',
        component: '@/pages/noticeDetail/index',
      },
      {
        exact: true,
        path: 'pcHelpCenter',
        component: '@/pages/pcHelpCenter/index',
      },
      {
        exact: true,
        path: '/pcHelpCenterDetail/:id',
        component: '@/pages/pcHelpCenterDetail/index',
      },
      { exact: true, path: 'metaverse', component: '@/pages/metaverse/index' },
      { path: '*', redirect: '/home' },
    ],
  },
];
