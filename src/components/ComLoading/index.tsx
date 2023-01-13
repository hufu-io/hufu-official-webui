import styles from './index.m.less';

type propsType = {
  text?: string;
  className?: string;
  color?: string;
};

function ComLpoading(props: propsType) {
  const { text, className } = props;
  const classNames = [styles.loading];
  if (className) {
    classNames.push(className);
  }
  return (
    <div className={classNames.join(' ')}>
      <div className={styles.loader}></div>
      {text ? <div className={styles.loadingtext}>{text}</div> : null}
    </div>
  );
}

export default ComLpoading;
