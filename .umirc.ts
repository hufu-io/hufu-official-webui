import { defineConfig } from 'umi';
import routes from './src/utils/routes';

let isProduct = process.env.DEPLOY_ENV == 'prod';
const metaArr = isProduct
  ? [
      {
        name: 'keywords',
        content: 'APLink',
      },
      {
        property: 'og:description',
        content: 'The most easy-to-use and secure crypto wallet',
      },
    ]
  : [
      {
        property: 'og:description',
        content: 'The most easy-to-use and secure crypto wallet',
      },
    ];

export default defineConfig({
  favicon: '/16_q.png',
  title: 'APLink',
  externals: isProduct ? {} : { vconsole: 'VConsole' },
  headScripts: isProduct
    ? []
    : [
        'https://cdn.bootcdn.net/ajax/libs/vConsole/3.15.1/vconsole.min.js',
        'new window.VConsole();',
      ],
  nodeModulesTransform: {
    type: 'none',
  },
  locale: {
    default: 'en_US',
    antd: true,
    baseNavigator: false,
    baseSeparator: '_',
  },
  proxy: {
    '/api': {
      target: 'https://m-ap.amaxtest.com/',
      changeOrigin: true,
      pathRewrite: { '^/api': '' },
    },
  },

  define: {
    'process.env.H5_BASE_URL': isProduct
      ? 'https://m.aplink.app'
      : 'https://m-ap.amaxtest.com',
    'process.env.isProd': isProduct,
  },
  routes: [...routes],
  fastRefresh: {},
  hash: true,
  // history: { type: 'hash' },
  exportStatic: {},
  //meta标签
  metas: [...metaArr],
});
