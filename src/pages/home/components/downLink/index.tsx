import ComAppLink from '@/components/business/ComAppLink';
import { HOME_APP_INTRODUCE_TEXTS, downBtnMap } from '@/utils/constants';
import { useIntl } from 'umi';
import styles from './index.m.less';

function DownLink() {
  const intl = useIntl();
  return (
    <div className={styles.signup}>
      <div className={styles.signup_header}>
        <div className={styles.signup_copyContainer}>
          <h2 className={styles.signup_heading}>Get APLink Wallet</h2>
          <p className={styles.large}>
            {intl.formatMessage({ id: 'HOME_APP_INTRODUCE_TITLE' })}
          </p>
        </div>
        <div className={styles.signup_buttonContainer}>
          <ComAppLink btns={downBtnMap} />
        </div>
      </div>
      <div className={styles.signup_features}>
        <div className={styles.signup_features_image}>
          <img src={require('@/assets/wallet-signup.png')} alt="mobile" />
        </div>
        <div className={styles.signup_features_features}>
          <ul className={styles.features}>
            {HOME_APP_INTRODUCE_TEXTS.map((v) => {
              return (
                <li className={styles.features_item} key={v}>
                  <span>
                    <img
                      src={require('@/assets/check_mark.png')}
                      alt=""
                      className={styles.features_icon}
                      style={{ marginRight: '1.5rem' }}
                    />
                  </span>
                  {v}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default DownLink;
