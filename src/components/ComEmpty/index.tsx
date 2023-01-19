import emptyState from '@/assets/noticeCenter/empty_state.svg';
import styles from './index.m.less';
function ComEmpty(props: any) {
  const { msg, className } = props;

  const classNames = [styles.empty_state_box];
  if (className) {
    classNames.push(className);
  }
  return (
    <div className={classNames.join(' ')}>
      <div className={styles.content_box}>
        <img src={emptyState} />
        <p>{msg ? msg : '当前暂无数据'}</p>
      </div>
    </div>
  );
}

export default ComEmpty;
