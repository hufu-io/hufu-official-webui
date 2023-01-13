import { NavLink, withRouter } from 'umi';
import { FOOTER_LIST, INDEX_DOWN_LINK_ICONS } from '@/utils/constants';
import styles from './index.m.less';

function Footer() {
  return (
    <div className={styles.footerBox}>
      <div className={styles.box_bg}>
        {FOOTER_LIST.map((v) => {
          return (
            <div className={styles.item_box} key={v.label}>
              <p className={styles.title}>{v.label}</p>
              <div className={styles.children_box}>
                {v.children.map((c: any) => {
                  return c.href ? (
                    <p className={styles.item}>
                      <NavLink to={c.href} key={c.href}>
                        {c.label}
                      </NavLink>
                    </p>
                  ) : (
                    <p className={styles.item} key={c.label}>
                      {c.label}
                    </p>
                  );
                })}
              </div>
            </div>
          );
        })}
        <div className={`${styles.item_box} ${styles.icon_box}`}>
          <p className={styles.title}>{INDEX_DOWN_LINK_ICONS.label}</p>
          <div className={styles.children_box}>
            {INDEX_DOWN_LINK_ICONS.item.map((v) => {
              return (
                <p key={v}>
                  <img src={require(`@/assets/${v}`)} className={styles.icon} />
                </p>
              );
            })}
          </div>
        </div>
      </div>
      <div className={styles.footer_bottom}>Copyright © 2022 APLink.</div>
    </div>
  );
}

export default withRouter(Footer);
