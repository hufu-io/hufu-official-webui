import { getIntl, getLocale } from 'umi';
const intl = getIntl(getLocale());

export const isMobile = document.body.clientWidth <= 768;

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

export const INDEX_DOWN_LINK_ICONS = {
  label: intl.formatMessage({ id: 'FOOTER_NAV_TITLE_4' }),
  // item: ['git.png', 'twitter.png', 'tg.png', 'wechat.png'],
  item: [
    {
      icon: 'git.png',
      href: '',
    },
    {
      icon: 'twitter.png',
      href: 'https://twitter.com/aplink_official',
    },
    {
      icon: 'tg.png',
      // href: 'https://t.me/aplink_official',
      href: 'https://t.me/aplink_official',
    },
  ],
};

export const FOOTER_LIST = [
  {
    label: intl.formatMessage({ id: 'FOOTER_NAV_TITLE_0' }),
    children: [
      {
        label: intl.formatMessage({ id: 'FOOTER_FEATURES_ITEM_0' }),
      },
      {
        label: intl.formatMessage({ id: 'FOOTER_FEATURES_ITEM_1' }),
      },
      {
        label: 'DAPP',
      },
    ],
  },
  {
    label: intl.formatMessage({ id: 'FOOTER_NAV_TITLE_1' }),
    children: [
      {
        label: 'BTC',
      },
      {
        label: 'ETH',
      },
      {
        label: 'LTC',
      },
      {
        label: 'DOT',
      },
      {
        label: 'EOS',
      },
    ],
  },
  {
    label: intl.formatMessage({ id: 'FOOTER_NAV_TITLE_2' }),
    children: [
      {
        label: intl.formatMessage({ id: 'FOOTER_EARN_ITEM_0' }),
      },
      {
        label: intl.formatMessage({ id: 'FOOTER_EARN_ITEM_1' }),
      },
      {
        label: intl.formatMessage({ id: 'FOOTER_EARN_ITEM_2' }),
      },
    ],
  },
  {
    label: intl.formatMessage({ id: 'FOOTER_NAV_TITLE_3' }),
    children: [
      {
        label: intl.formatMessage({ id: 'FOOTER_EARN_COMPANY_0' }),
        href: '/we',
      },
      {
        label: 'FAQ',
        href: '/we',
      },
    ],
  },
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
    label: 'Indonesia',
    key: 'id_ID',
  },
  {
    label: 'Tiếng việt',
    key: 'vi_VN',
  },
];

export const navs = [
  {
    href: '/home',
    label: intl.formatMessage({ id: 'TOP_NAV_HOME' }),
    type: 1,
  },
  {
    href: isMobile
      ? `/noticeCenter/list?language=${localStorage.getItem('umi_locale')}`
      : '/notice',
    label: intl.formatMessage({ id: 'TOP_NAV_ANNOUNCEMENT' }),
    type: 1,
  },
  {
    href: isMobile
      ? `/helpCenter/list?language=${localStorage.getItem('umi_locale')}`
      : '/pcHelpCenter',
    label: intl.formatMessage({ id: 'HELP_CENTER' }),
    type: 1,
  },
  {
    href: 'https://skynet.certik.com/projects/aplink',
    label: intl.formatMessage({ id: 'SECURITY_AUDIT' }),
    type: 2,
  },
  {
    href: '/we',
    label: intl.formatMessage({ id: 'TOP_NAV_ABOUT' }),
    type: 1,
  },
];

export const downBtnMap = [
  {
    isAndroid: true,
    // area: intl.formatMessage({ id: 'COMAPPLINK_APP_DOWN_LINK_ONE' }),
    href: 'https://cdn.aplink.app/download/$APK_FILENAME',
  },
  //   {
  //   isAndroid: true,
  //   area: intl.formatMessage({ id: 'COMAPPLINK_APP_DOWN_LINK_TWO' }),
  //   href: 'https://cdn2.aplink.app/download/$APK_FILENAME',
  // },
  // {
  //   isAndroid: true,
  //   area: intl.formatMessage({ id: 'COMAPPLINK_APP_DOWN_LINK_THREE' }),
  //   href: 'https://cdn.aplink.app/download/$APK_FILENAME',
  // },
  {
    isAndroid: false,
    area: null,
    href: 'https://apps.apple.com/app/aplink/id1631775355',
  },
];

export const metaverseBtnMap = [
  {
    isAndroid: true,
    // area: intl.formatMessage({ id: 'COMAPPLINK_APP_DOWN_LINK_ONE' }),
    href: 'https://aplink-prod.oss-ap-southeast-1.aliyuncs.com/metaverse/APLink_Meta.apk',
  },
  // {
  //   isAndroid: true,
  //   area: intl.formatMessage({ id: 'COMAPPLINK_APP_DOWN_LINK_TWO' }),
  //   href: 'https://aplink-hk.oss-cn-hongkong.aliyuncs.com/metaverse/APLink_Meta.apk',
  // },
  // {
  //   isAndroid: true,
  //   area: intl.formatMessage({ id: 'COMAPPLINK_APP_DOWN_LINK_THREE' }),
  //   href: 'https://aplink-sh.oss-cn-shanghai.aliyuncs.com/metaverse/APLink_Meta.apk',
  // },
];
