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
      {
        property: 'og:image',
        content: '16_q.png',
      },
    ]
  : [
      {
        property: 'og:description',
        content: 'The most easy-to-use and secure crypto wallet',
      },
      {
        property: 'og:image',
        content: '16_q.png',
      },
    ];

export default defineConfig({
  favicon: '16_q.png',
  title: 'APLink',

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
      target: 'https://m-ap.ambt.art/',
      changeOrigin: true,
      pathRewrite: { '^/api': '' },
    },
  },

  define: {
    'process.env.H5_BASE_URL': isProduct
      ? 'https://m.aplink.app'
      : 'https://m-ap.ambt.art',
  },
  routes: [...routes],
  fastRefresh: {},
  // history: { type: 'hash' },
  exportStatic: {},
  //meta标签
  metas: [...metaArr],
});
