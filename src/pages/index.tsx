import './index.less';
import { useState, useEffect } from 'react';
import { ReactComponent as Logo } from '@/assets/pc-logo.svg';
import { NavLink, setLocale, getLocale, useIntl, history } from 'umi';

import {
  INDEX_DOWN_LINK_LEFT,
  INDEX_DOWN_LINK_CENTER,
  INDEX_DOWN_LINK_RIGHT,
  INDEX_DOWN_LINK_ICONS,
  isMobile,
} from '@/utils/constants';
import VConsole from 'vconsole';
export default function IndexPage(props: any) {
  const intl = useIntl();
  // 弹框按钮标识 true打开 false关闭
  const [modalFlag, setModalFlag] = useState(false);
  // h5按钮标识 true打开按钮列表 false关闭
  const [H5flag, setH5Flag] = useState(false);
  // 客户端标识 true为移动端 false为pc端
  const [clientFlag, setClientFlag] = useState(false);
  // 遮罩表示
  const [maskFlag, setMaskFlag] = useState('none');
  //切换语言
  const languageChange = () => {
    const language = getLocale();
    console.log(language);
    if (language === 'zh_CN') {
      setLocale('en_US', true);
    } else {
      setLocale('zh_CN', true);
    }
  };
  // 遮罩禁止滚动相关
  const stopScroll = (event) => {
    event.preventDefault();
  };
  const openMask = () => {
    setMaskFlag('block');
    document
      .getElementsByClassName('mask')[0]
      .addEventListener('touchmove', stopScroll, { passive: false });
  };
  //关闭遮罩
  const closeMask = () => {
    setMaskFlag('none');
    document
      .getElementsByClassName('mask')[0]
      .removeEventListener('touchmove', stopScroll);
  };
  //app带参数进入官网
  const resetLang = () => {
    if (props.location.query.language) {
      setLocale(props.location.query.language, false);
      props.history.push('/home');
    }
  };
  useEffect(() => {
    if (process.env.H5_BASE_URL == 'https://m-ap.ambt.art') {
      const vConsole = new VConsole();
    }
    // app进入页面时的语言判断
    resetLang();
    //判断设备
    navigator.userAgent.indexOf('iPhone') != -1 && setClientFlag(true);
    navigator.userAgent.indexOf('Android') != -1 && setClientFlag(true);
  }, []);
  return (
    <div className="body_box">
      {/* 首部导航 */}
      {/* 遮罩层 */}
      {isMobile && (
        <div
          className="mask"
          style={{ display: maskFlag }}
          onClick={() => {
            setH5Flag(false);
            closeMask();
          }}
        ></div>
      )}
      <header className={`header_my wrapper ${clientFlag ? 'sticky_box' : ''}`}>
        <div className="inner">
          <Logo
            className="logowrapper"
            onClick={() => {
              history.push('/home');
            }}
          />

          {/* 移动端导航按钮列表 */}
          {isMobile ? (
            <div
              className="h5_btn"
              onClick={() => {
                setH5Flag(!H5flag);
              }}
            >
              {/* 关闭icon */}
              <img
                src={require(`@/assets/cross.png`)}
                style={{ width: '15px', display: H5flag ? '' : 'none' }}
                onClick={() => {
                  closeMask();
                }}
              />
              {/* 打开icon */}
              <img
                src={require(`@/assets/list.png`)}
                style={{ width: '17px', display: H5flag ? 'none' : '' }}
                onClick={() => {
                  openMask();
                }}
              />
            </div>
          ) : (
            <nav className="pc-nav">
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
                  props.location.pathname.indexOf('/we') != -1
                    ? 'nav_hover'
                    : ''
                }
              >
                {intl.formatMessage({ id: 'TOP_NAV_ABOUT' })}
              </NavLink>
              <a
                className="langeTip"
                onClick={() => {
                  languageChange();
                }}
              >
                {intl.formatMessage({ id: 'TOP_NAV_LANGUAGE' })}
              </a>
            </nav>
          )}
        </div>
        {/* 移动端导航按钮 */}
        <div
          className="h5_btns_box"
          style={{ display: H5flag ? 'block' : 'none' }}
          onClick={() => {
            closeMask();
            setH5Flag(false);
          }}
        >
          <NavLink
            to="/home"
            onClick={() => {}}
            className={
              props.location.pathname.indexOf('/home') != -1 ? 'nav_hover' : ''
            }
          >
            {intl.formatMessage({ id: 'TOP_NAV_HOME' })}
          </NavLink>
          <a
            onClick={() => {
              history.push({
                pathname: '/noticeCenter/list',
                query: {
                  language: localStorage.getItem('umi_locale'),
                },
              });
            }}
          >
            {intl.formatMessage({ id: 'TOP_NAV_ANNOUNCEMENT' })}
          </a>
          <NavLink
            to="/we"
            onClick={() => {}}
            className={
              props.location.pathname.indexOf('/we') != -1 ? 'nav_hover' : ''
            }
          >
            {intl.formatMessage({ id: 'TOP_NAV_ABOUT' })}
          </NavLink>
          <a
            className="langeTip"
            onClick={() => {
              languageChange();
            }}
          >
            {intl.formatMessage({ id: 'TOP_NAV_LANGUAGE' })}
          </a>
        </div>
      </header>
      <div className="page">{props.children}</div>
      {/* 底部导航 */}
      <footer className="footer">
        <div className="footer-top">
          <div className="footer-txt sec-contain clearfix">
            <div className="p-us about-item fl">
              <div className="connect-title">Features</div>
              <ul>
                {INDEX_DOWN_LINK_LEFT.map((v) => {
                  return <li key={v}>{v}</li>;
                })}
              </ul>
            </div>

            <div className="c-us about-item fl">
              <div className="connect-title">Assets</div>
              <ul>
                {INDEX_DOWN_LINK_CENTER.map((v) => {
                  return <li key={v}>{v}</li>;
                })}
              </ul>
            </div>

            <div className="l-us about-item fl">
              <div className="connect-title">Earn</div>
              <ul>
                {INDEX_DOWN_LINK_RIGHT.map((v) => {
                  return <li key={v}>{v}</li>;
                })}
              </ul>
            </div>
            <div className="l-us about-item fl">
              <div className="connect-title">Company</div>
              <ul>
                <li>
                  <NavLink to="/we">About us</NavLink>
                </li>
                <li>
                  <NavLink to="/we">FAQ</NavLink>
                </li>
              </ul>
            </div>
            {/* 友链图标 首页隐藏 关于显示 */}
            <div
              className="of-me-us about-item fr"
              style={{
                display: props.location.pathname === '/home' ? 'none' : 'block',
              }}
            >
              <div className="connect-title">Official Media</div>
              <ul className="icon-list">
                {INDEX_DOWN_LINK_ICONS.map((v) => {
                  return (
                    <li key={v}>
                      <img src={require(`@/assets/${v}`)} />
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-txt sec-contain">
            <div className="clearfix">
              <div className="fl">Copyright © 2022 APLink.</div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
