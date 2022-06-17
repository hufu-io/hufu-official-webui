import { defineConfig } from 'umi';
import routes from './src/utils/routes';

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
  routes: [...routes],
  fastRefresh: {},
});
