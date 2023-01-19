import { HOME_MAP_DATA } from '@/utils/constants';
import styles from './index.m.less';
function UserMap() {
  return (
    <div className={styles.map}>
      {HOME_MAP_DATA.map((v, i) => {
        return (
          <div
            className={`${styles.card} ${styles[`card_${i + 1}`]}`}
            key={v.img}
          >
            <div>
              <img src={require(`@/assets/${v.img}`)} alt="cryptouser-katie" />
            </div>
            <div className={styles.copy}>
              <div>
                <span>
                  {v.from}
                  <span className={styles.username}>{v.name}</span>
                </span>
                <span className={`${styles.alt_text} ${styles.currency}`}>
                  {v.currency}
                </span>
              </div>
              <div>
                <span className={`${styles.alt_text} ${styles.shortAddress}`}>
                  ${v.token}
                </span>
                <span className={`${styles.alt_text} ${styles.longAddress}`}>
                  ${v.token}
                </span>
                <span className={`${styles.alt_text} ${styles.currency}`}>
                  {v.money}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default UserMap;
