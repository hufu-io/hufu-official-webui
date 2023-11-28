import styles from './index.m.less';
import VConsole from 'vconsole';
import { useEffect } from 'react';
function NoticeCenter(props: any) {
  return <div className="notice_center_box">{props.children}</div>;
}
export default NoticeCenter;
