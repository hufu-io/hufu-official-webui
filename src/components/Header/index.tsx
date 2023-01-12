import { useState, useEffect, useCallback } from 'react';
import { ReactComponent as Logo } from '@/assets/pc-logo.svg';
import ChangeLangSvg from '@/assets/changeLang.svg';
import {
  NavLink,
  setLocale,
  getLocale,
  useIntl,
  history,
  withRouter,
} from 'umi';
import { langMap } from '@/utils/constants';
import Dropdown from '../ComDropdown';
import MobileMenu from './components/mobileMenu';
import './index.less';

function Header(props: any) {
  const intl = useIntl();

  // h5按钮标识 true打开按钮列表 false关闭
  const [isShow, setIsShow] = useState(false);
  // 客户端标识 true为移动端 false为pc端
  const [clientFlag, setClientFlag] = useState(true);
  //切换语言
  const languageChange = (item: any) => {
    const { key } = item;
    setLocale(key);
  };
  // 遮罩禁止滚动相关
  const stopScroll = useCallback((event: any) => {
    event.preventDefault();
  }, []);
  const handleScroll = (flag: boolean) => {
    const body = document.body;
    if (flag) {
      body.addEventListener('touchmove', stopScroll, { passive: false });
    } else {
      body.removeEventListener('touchmove', stopScroll);
    }
  };
  //app带参数进入官网
  const resetLang = () => {
    if (props.location.query.language) {
      setLocale(props.location.query.language, false);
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
    //判断设备
    navigator.userAgent.indexOf('iPhone') != -1 && setClientFlag(true);
    navigator.userAgent.indexOf('Android') != -1 && setClientFlag(true);
  }, []);
  useEffect(() => {
    handleScroll(isShow);
  }, [isShow]);
  return (
    <div className="headerBox">
      <header className={`header_my wrapper`}>
        <div className="inner">
          <Logo
            className="logowrapper"
            onClick={() => {
              history.push('/home');
            }}
          />

          <img
            src={require(`@/assets/${isShow ? 'cross.png' : 'list.png'}`)}
            style={{ width: isShow ? '15px' : '17px' }}
            className="h5_menu_btn"
            onClick={() => {
              setIsShow(!isShow), handleScroll(!isShow);
            }}
            // onClick={() => { setIsShow(!isShow), handleScroll(!isShow) }}
          />

          <nav className="pc_nav">
            {/* pc端导航按钮 */}
            <NavLink
              to="/home"
              className={
                props.location.pathname.indexOf('/home') != -1
                  ? 'nav_hover'
                  : ''
              }
            >
              {intl.formatMessage({ id: 'TOP_NAV_HOME' })}
            </NavLink>
            <NavLink
              to="/notice"
              className={
                props.location.pathname.indexOf('/notice') != -1
                  ? 'nav_hover'
                  : ''
              }
            >
              {intl.formatMessage({ id: 'TOP_NAV_ANNOUNCEMENT' })}
            </NavLink>
            <NavLink
              to="/we"
              className={
                props.location.pathname.indexOf('/we') != -1 ? 'nav_hover' : ''
              }
            >
              {intl.formatMessage({ id: 'TOP_NAV_ABOUT' })}
            </NavLink>
            <Dropdown
              items={langMap}
              placement="bottom"
              className={`langsMenu`}
              onClick={(item: any) => {
                languageChange(item);
              }}
            >
              <p className="lang_box">
                <img src={ChangeLangSvg} alt="" />
                <span>{nowLang()}</span>
              </p>
            </Dropdown>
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
