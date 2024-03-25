import { ReactComponent as Logo } from '@/assets/pc-logo.svg';
import { langMap, navs } from '@/utils/constants';
import { getComClassName, isZh } from '@/utils/fn';
import { useEffect, useState } from 'react';
import { NavLink, getLocale, history, setLocale, withRouter } from 'umi';
import ChangeLang from './components/changeLang';
import MobileMenu from './components/mobileMenu';
import styles from './index.m.less';
function Header(props: any) {
  const { className } = props;
  const [isShow, setIsShow] = useState(false);
  const comClassName = getComClassName(styles.headerBox, className);
  //切换语言
  const languageChange = (item: any) => {
    const { key } = item;
    setLocale(key);
  };
  // 遮罩禁止滚动相关
  // const stopScroll = useCallback((event: any) => {
  //   event.preventDefault();
  // }, []);
  // const handleScroll = (flag: boolean) => {
  //   const body = document.body;
  //   if (flag) {
  //     body.addEventListener('touchmove', stopScroll, { passive: false });
  //   } else {
  //     body.removeEventListener('touchmove', stopScroll);
  //   }
  // };
  //app带参数进入官网
  const resetLang = () => {
    if (props.location.query.language) {
      const language = isZh(props.location.query.language)
        ? 'zh_CN'
        : props.location.query.language;
      setLocale(language, false);
      props.history.push('/home');
    }
  };
  const nowLang = () => {
    const langItem: any = langMap.find((v) => v.key == getLocale());
    return langItem?.label;
  };
  useEffect(() => {
    // app进入页面时的语言判断
    resetLang();
  }, []);
  // useEffect(() => {
  //   handleScroll(isShow);
  // }, [isShow]);
  return (
    <div className={comClassName}>
      <header className={`${styles.header_my} ${styles.wrapper}`}>
        <div className={styles.inner}>
          <Logo
            className={styles.logowrapper}
            onClick={() => {
              history.push('/home');
            }}
          />

          <img
            src={require(`@/assets/${isShow ? 'cross.png' : 'list.png'}`)}
            style={{ width: isShow ? '15px' : '17px' }}
            className={styles.h5_menu_btn}
            onClick={() => {
              setIsShow(!isShow);
              // handleScroll(!isShow);
            }}
          />

          <nav className={styles.pc_nav}>
            {/* pc端导航按钮 */}
            {navs.map((v) => {
              return v.type == 1 ? (
                <NavLink
                  to={v.href}
                  className={
                    props.location.pathname.indexOf(v.href) != -1
                      ? styles.nav_hover
                      : ''
                  }
                  key={v.href}
                >
                  {v.label}
                </NavLink>
              ) : (
                <a href={v.href} target="_blank" key={v.href}>
                  {v.label}
                </a>
              );
            })}
            <ChangeLang
              langs={langMap}
              nowLang={nowLang()}
              languageChange={languageChange}
            />
          </nav>
        </div>
        {/* 移动端导航按钮 */}
        {isShow && (
          <MobileMenu
            onClose={() => {
              setIsShow(false);
            }}
            languageChange={languageChange}
            nowLang={nowLang()}
          />
        )}
      </header>
    </div>
  );
}

export default withRouter(Header);
