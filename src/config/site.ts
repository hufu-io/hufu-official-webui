export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "HuFu",
  description: "Secure, seamless blockchain asset management for decentralized finance.",
  hufuApkLink:"https://cdn.hufu.io/apk/prod/hufu-latest.apk",
  googlePlayLink:"https://play.google.com/store/apps/details?id=com.hufu.flutter",
  hufuChromewebstore:"https://chromewebstore.google.com/detail/hufu-wallet/eeaniaajpipfaknedgpmjmdjdbglbhoe?utm_source=item-share-cb",
  hufuAppleLink:"https://apps.apple.com/hk/app/hufu-wallet/id6745240051",
  languagesList:[
    { label: "en", value: "English" },
    { label: "ja", value: "日本語" },
    { label: "ko", value: "한국어" },
    { label: "fr", value: "Français" },
    { label: "es", value: "Español" },
    { label: "zh-CN", value: "简体" },
    { label: "zh-HK", value: "繁體" },

  ],
  languagesOption:{
    "en":"English",
    "ja":"日本語",
    "ko":"한국어",
    "zh-CN":"简体",
    "zh-HK":"繁體",
    "zh-SG":"简体",
    "fr":"Français",
    "es":"Español"
  },
  developerLinks: {
    github: "https://github.com/fullon-labs",
    twitter: "https://twitter.com/fullonlabs",
    docs: "https://docs.flon.network",
    discord: "https://discord.gg/9b6yyZKmH4",
    whitePaper:
      "https://drive.google.com/file/d/120e9BcSkQiZhaSomu5O6Z3xd5N3VJ7kP/view?usp=sharing",
    devdocs: "https://devdocs.flon.network",
    bugBountyProgram: "https://docs.flon.network/bug_bounty_program",
    subventions: "https://forms.gle/uZWV6kCJ1y9m88Xk8",
    evmExplorerTestnet: "https://t-evm.flonscan.io/",
    wasmExplorerMainnet: "",
    wasmExplorerTestnet: "",
  },
  communitiesLinks: {
    twitter: "https://twitter.com/fullonlabs",
    telegram: "https://t.me/flondao",
    medium: "https://medium.com/fullonlabs",
    discord: "https://discord.gg/bsUxvcabum",
    forum: "https://forum.flon.network",
  },
  bottomLinks: {
    facebook: "",
    youtube: "https://www.youtube.com/@fullonlabs",
    whatsapp: "",
    instagram: "",
    twitter: "https://twitter.com/fullonlabs",
  }
};
