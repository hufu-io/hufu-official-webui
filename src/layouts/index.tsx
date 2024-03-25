import Footer from '@/components/Footer';
import Header from '@/components/Header';
import useObserver from '@/hooks/useObserver';
import 'antd/dist/antd.css';
import styles from './index.m.less';

function MainLaoyt(props: any) {
  const { isView } = useObserver({ target: '#showTag' });

  return (
    <div className={styles.body_box}>
      <Header className={`${isView ? styles.fixedTop : ''}`} />
      <div id={'showTag'}></div>
      <div className={styles.body_content}>{props.children}</div>
      <Footer />
    </div>
  );
}

export default MainLaoyt;
