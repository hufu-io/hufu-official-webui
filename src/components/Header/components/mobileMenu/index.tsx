import { NavLink, useIntl, history, getLocale, withRouter } from 'umi';
import { useState } from 'react';
import styles from './index.m.less';
import MobileChangeLang from '../mobileChangeLang';
import { navs } from '@/utils/constants';

function MobileMenu(props: any) {
  const { onClose, languageChange, nowLang } = props;
  const [isShow, setIsShow] = useState(false);
  const intl = useIntl();
  return (
    <div className={styles.mask} onClick={onClose}>
      <div className={styles.h5_btns_box}>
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
