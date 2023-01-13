import { getIntl, getLocale } from 'umi';
const intl = getIntl(getLocale());

//NFT icons
export const NTF_GRID_DATA: Array<any> = [
  [
    '',
    'token.png',
    '',
    'token2.png',
    '',
    'BTC.png',
    '',
    'UNI.png',
    '',
    'token3.png',
    '',
  ],
  [
    'mkr.png',
    '',
    'cryptokitties.png',
    '',
    'LINK.png',
    '',
    'token4.png',
    '',
    'token5.png',
    '',
    'COMP.png',
  ],
  [
    '',
    'token6.png',
    '',
    'punks.png',
    '',
    'axie.png',
    '',
    'ETH.png',
    '',
    'USDC.png',
    '',
  ],
];
export const GRID_NUM = 11;
// dapp card
export const HOME_MAP_DATA = [
  {
    from: 'Sent from',
    name: '@Adela',
    currency: '$60.00',
    token: '0x31df....9s2f',
    money: '0.002 BTC ',
    img: 'katie.png',
  },
  {
    from: 'Received by',
    name: '@Lorraine',
    currency: '$60.00',
    token: '0x56df....e6rt ',
    money: '72.65 USDT',
    img: 'malik.png',
  },
];

//footer
export const INDEX_DOWN_LINK_LEFT = [
  'Multi-chain Wallets',
  'Instant Exchange',
  'DAPP',
];

export const INDEX_DOWN_LINK_CENTER = ['BTC', 'ETH', 'LTC', 'DOT', 'EOS'];

export const INDEX_DOWN_LINK_RIGHT = [
  'Flow of mining',
  'staking',
  'Stablecoins',
];

export const INDEX_DOWN_LINK_ICONS = [
  'git.png',
  'twitter.png',
  'tg.png',
  'wechat.png',
];

export const COMSWIPER_SLIDE_TEXTS = [
  {
    content: intl.formatMessage({ id: 'COMSWIPER_SLIDE_TEXTS_CONTENT_0' }),
    img: 'main2.png',
    subtitle: intl.formatMessage({ id: 'COMSWIPER_SLIDE_TEXTS_SUBTITLE_0' }),
    title: intl.formatMessage({ id: 'COMSWIPER_SLIDE_TEXTS_TITLE_0' }),
  },
  {
    content: intl.formatMessage({ id: 'COMSWIPER_SLIDE_TEXTS_CONTENT_1' }),
    img: 'main1.png',
    title: intl.formatMessage({ id: 'COMSWIPER_SLIDE_TEXTS_TITLE_1' }),
  },
  {
    content: intl.formatMessage({ id: 'COMSWIPER_SLIDE_TEXTS_CONTENT_2' }),
    img: 'main.png',
    title: intl.formatMessage({ id: 'COMSWIPER_SLIDE_TEXTS_TITLE_2' }),
  },
];

export const HOME_APP_INTRODUCE_TEXTS = [
  intl.formatMessage({ id: 'HOME_APP_INTRODUCE_TEXTS_0' }),
  intl.formatMessage({ id: 'HOME_APP_INTRODUCE_TEXTS_1' }),
  intl.formatMessage({ id: 'HOME_APP_INTRODUCE_TEXTS_2' }),
];

export const HOME_NFT_GRID_DOWN_TEXTS = [
  {
    text: intl.formatMessage({ id: 'HOME_NFT_GRID_DOWN_TEXTS_TEXT_0' }),
    title: intl.formatMessage({ id: 'HOME_NFT_GRID_DOWN_TEXTS_TITLE_0' }),
  },
  {
    text: intl.formatMessage({ id: 'HOME_NFT_GRID_DOWN_TEXTS_TEXT_1' }),
    title: intl.formatMessage({ id: 'HOME_NFT_GRID_DOWN_TEXTS_TITLE_1' }),
  },
  {
    text: intl.formatMessage({ id: 'HOME_NFT_GRID_DOWN_TEXTS_TEXT_2' }),
    title: intl.formatMessage({ id: 'HOME_NFT_GRID_DOWN_TEXTS_TITLE_2' }),
  },
];

export const WE_ABOT_WE_TESTS = {
  textes: [
    intl.formatMessage({ id: 'WE_ABOT_WE_TESTS_TEXTES_0' }),
    intl.formatMessage({ id: 'WE_ABOT_WE_TESTS_TEXTES_1' }),
    intl.formatMessage({ id: 'WE_ABOT_WE_TESTS_TEXTES_2' }),
  ],
  title: intl.formatMessage({ id: 'WE_ABOT_WE_TESTS_TITLE' }),
};

export const WE_QUESTION_QUESTIONS = [
  {
    texts: [
      intl.formatMessage({ id: 'WE_QUESTION_QUESTIONS_TEST_0_0' }),
      intl.formatMessage({ id: 'WE_QUESTION_QUESTIONS_TEST_0_1' }),
    ],
    title: intl.formatMessage({ id: 'WE_QUESTION_QUESTIONS_TITLE_0' }),
  },
  {
    texts: [
      intl.formatMessage({ id: 'WE_QUESTION_QUESTIONS_TEST_1_0' }),
      intl.formatMessage({ id: 'WE_QUESTION_QUESTIONS_TEST_1_1' }),
    ],
    title: intl.formatMessage({ id: 'WE_QUESTION_QUESTIONS_TITLE_1' }),
  },
  {
    texts: [intl.formatMessage({ id: 'WE_QUESTION_QUESTIONS_TEST_2_0' })],
    title: intl.formatMessage({ id: 'WE_QUESTION_QUESTIONS_TITLE_2' }),
  },
  {
    texts: [
      intl.formatMessage({ id: 'WE_QUESTION_QUESTIONS_TEST_3_0' }),
      intl.formatMessage({ id: 'WE_QUESTION_QUESTIONS_TEST_3_1' }),
      intl.formatMessage({ id: 'WE_QUESTION_QUESTIONS_TEST_3_2' }),
    ],
    title: intl.formatMessage({ id: 'WE_QUESTION_QUESTIONS_TITLE_3' }),
  },
  {
    texts: [
      intl.formatMessage({ id: 'WE_QUESTION_QUESTIONS_TEST_4_0' }),
      intl.formatMessage({ id: 'WE_QUESTION_QUESTIONS_TEST_4_1' }),
      intl.formatMessage({ id: 'WE_QUESTION_QUESTIONS_TEST_4_2' }),
    ],
    title: intl.formatMessage({ id: 'WE_QUESTION_QUESTIONS_TITLE_4' }),
  },
  {
    texts: [
      intl.formatMessage({ id: 'WE_QUESTION_QUESTIONS_TEST_5_0' }),
      intl.formatMessage({ id: 'WE_QUESTION_QUESTIONS_TEST_5_1' }),
      intl.formatMessage({ id: 'WE_QUESTION_QUESTIONS_TEST_5_2' }),
      intl.formatMessage({ id: 'WE_QUESTION_QUESTIONS_TEST_5_3' }),
      intl.formatMessage({ id: 'WE_QUESTION_QUESTIONS_TEST_5_4' }),
    ],
    title: intl.formatMessage({ id: 'WE_QUESTION_QUESTIONS_TITLE_5' }),
  },
];

export const langMap = [
  {
    label: 'English',
    key: 'en_US',
  },
  {
    label: '简体中文',
    key: 'zh_CN',
  },
  {
    label: 'indonesia',
    key: 'id_ID',
  },
  {
    label: 'Việt nam',
    key: 'vi_VN',
  },
];

export const navs = [
  {
    href: '/home',
    label: intl.formatMessage({ id: 'TOP_NAV_HOME' }),
  },
  {
    href: '/notice',
    label: intl.formatMessage({ id: 'TOP_NAV_ANNOUNCEMENT' }),
  },
  {
    href: '/we',
    label: intl.formatMessage({ id: 'TOP_NAV_ABOUT' }),
  },
];

export const isMobile = document.body.clientWidth <= 960;
