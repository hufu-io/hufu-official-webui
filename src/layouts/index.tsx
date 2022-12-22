import { useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import VConsole from 'vconsole';

import './index.less';

function MainLaoyt(props: any) {
  useEffect(() => {
    if (process.env.H5_BASE_URL == 'https://m-ap.ambt.art') {
      const vConsole = new VConsole();
    }
  }, []);
  return (
    <div className="body_box">
      <Header />
      <div>{props.children}</div>
      <Footer />
    </div>
  );
}

export default MainLaoyt;
