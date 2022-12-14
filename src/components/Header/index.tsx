import { useState, useEffect } from 'react';
import { ReactComponent as Logo } from '@/assets/pc-logo.svg';
import {
  NavLink,
  setLocale,
  getLocale,
  useIntl,
  history,
  withRouter,
} from 'umi';
import { isMobile } from '@/utils/constants';
import './index.less';

function Header(props: any) {
  const intl = useIntl();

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
  const stopScroll = (event: any) => {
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
    // app进入页面时的语言判断
    resetLang();
    //判断设备
    navigator.userAgent.indexOf('iPhone') != -1 && setClientFlag(true);
    navigator.userAgent.indexOf('Android') != -1 && setClientFlag(true);
  }, []);
  return (
    <div className="headerBox">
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
    </div>
  );
}

export default withRouter(Header);
