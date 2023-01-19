import { NavLink, useIntl, history, getLocale, withRouter } from 'umi';
import { useState } from 'react';
import styles from './index.m.less';
import MobileChangeLang from '../mobileChangeLang';
function MobileMenu(props: any) {
  const { onClose, languageChange, nowLang } = props;
  const [isShow, setIsShow] = useState(false);
  const intl = useIntl();
  return (
    <div className={styles.mask} onClick={onClose}>
      <div className={styles.h5_btns_box}>
        <NavLink
          to="/home"
          onClick={() => {}}
          className={
            props.location.pathname.indexOf('/home') != -1
              ? styles.nav_hover
              : ''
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
            props.location.pathname.indexOf('/we') != -1 ? styles.nav_hover : ''
          }
        >
          {intl.formatMessage({ id: 'TOP_NAV_ABOUT' })}
        </NavLink>
        <div className={styles.line}></div>
        <div onClick={(e) => e.stopPropagation()} className={styles.changeItem}>
          <MobileChangeLang
            open={isShow}
            handleShow={setIsShow}
            onChange={(item: any) => {
              languageChange(item);
            }}
          >
            {nowLang}
          </MobileChangeLang>
        </div>
      </div>
    </div>
  );
}

export default withRouter(MobileMenu);
