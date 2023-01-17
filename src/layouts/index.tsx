import { useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import VConsole from 'vconsole';
import 'antd/dist/reset.css';
import styles from './index.m.less';

function MainLaoyt(props: any) {
  useEffect(() => {
    if (process.env.H5_BASE_URL == 'https://m-ap.ambt.art') {
      const vConsole = new VConsole();
    }
  }, []);
  return (
    <div className={styles.body_box}>
      <Header />
      <div className={styles.body_content}>{props.children}</div>
      <Footer />
    </div>
  );
}

export default MainLaoyt;
