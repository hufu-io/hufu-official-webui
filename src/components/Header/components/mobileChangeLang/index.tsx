import select_open from '@/assets/select_open.svg';
import select_close from '@/assets/select_close.svg';
import { langMap } from '@/utils/constants';
import styles from './index.m.less';

function MobileChangeLang(props: any) {
  const { children, open, handleShow, onChange } = props;
  return (
    <div
      className={`${styles.lang_box} ${open ? styles.showing : ''}`}
      onClick={() => {
        handleShow(!open);
      }}
    >
      <p className={open ? styles.weight_text : ''}>
        {children}
        <img src={open ? select_close : select_open} className={styles.icon} />
      </p>
      <div
        className={styles.lang_menu}
        style={{ display: open ? 'block' : 'none' }}
      >
        {langMap.map((v) => {
          return (
            <div
              key={v.key}
              className={styles.menu_item}
              onClick={() => {
                onChange(v);
              }}
            >
              {v.label}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default MobileChangeLang;
