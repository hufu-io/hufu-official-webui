import { useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import VConsole from 'vconsole';
import 'antd/dist/antd.css';
import styles from './index.m.less';
import useObserver from '@/hooks/useObserver';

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
