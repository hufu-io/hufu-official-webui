import styles from './index.m.less';
import VConsole from 'vconsole';
import { useEffect } from 'react';
function NoticeCenter(props: any) {
  useEffect(() => {
    if (process.env.H5_BASE_URL == 'https://m-ap.ambt.art') {
      const vConsole = new VConsole();
    }
  }, []);
  return <div className="notice_center_box">{props.children}</div>;
}
export default NoticeCenter;
