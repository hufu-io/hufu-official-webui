function getIsRouteActive(path) {
  const { pathname } = window.location;
  return path === pathname.split('/')[1];
}

var subNavLinks = [
  {
    label: 'Get it now',
    active: false,
    url: '/#signup',
  },
  {
    label: 'FAQ',
    active: getIsRouteActive('faq'),
    url: 'faq',
  },
];

var globalNavProps = {
  subNavLinks,
  useNewLogo: true,
  productName: 'Wallet',
  productUrl: '/',
  signUpUrl: '/#signup',
  showSignInButton: false,
};
