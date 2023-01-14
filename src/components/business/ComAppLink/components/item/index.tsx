import styles from './index.m.less';
import { ReactComponent as Android } from '@/assets/android.svg';
import { ReactComponent as Ios } from '@/assets/ios.svg';
function Item(props: any) {
  const { href, area, isAndroid, androidFlag, isMobile } = props;
  return isAndroid ? (
    <a
      href={href}
      target="_block"
      className={`${styles.down_btn} ${
        isMobile && !androidFlag ? styles.hiddenBtn : ''
      }`}
      // style={{ display: androidFlag ? '' : 'none' }}
    >
      <div className={styles.down_btn}>
        <Android className={styles.down_btn_icon} />
        <div className={styles.down_btn_title}>
          <span className={styles.down_btn_one}>Download APK</span>
          <span className={styles.down_btn_two}>
            Android
            <span style={{ fontSize: '10px' }}>{area}</span>
          </span>
        </div>
      </div>
    </a>
  ) : (
    <a
      className={`${styles.down_btn} ${
        isMobile && androidFlag ? styles.hiddenBtn : ''
      }`}
      target="_block"
      href={href}
      // style={{ display: androidFlag ? 'none' : '' }}
    >
      <div className={styles.down_btn}>
        <Ios className={styles.down_btn_icon} />
        <div className={styles.down_btn_title}>
          <span className={styles.down_btn_one}>Download</span>
          <span className={styles.down_btn_two}>App Store</span>
        </div>
      </div>
    </a>
  );
}

export default Item;
