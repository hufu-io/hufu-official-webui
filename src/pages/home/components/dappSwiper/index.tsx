import { useIntl } from 'umi';
import { COMSWIPER_SLIDE_TEXTS } from '@/utils/constants';
import ComSwiper from '@/components/ComSwiper';
import styles from './index.m.less';
function DappSwiper() {
  const intl = useIntl();
  return (
    <div className={styles.dapps}>
      <header className={styles.section_heading}>
        <h2 className={styles.section_heading__title}>
          {intl.formatMessage({ id: 'HOME_SWIPER_TITLE' })}
        </h2>
        <p className="section-heading__text">
          {intl.formatMessage({ id: 'HOME_SWIPER_SUBTITLE' })}
        </p>
      </header>
      <ComSwiper dataSource={COMSWIPER_SLIDE_TEXTS} />
    </div>
  );
}

export default DappSwiper;
