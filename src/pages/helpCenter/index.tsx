import styles from './index.m.less';
import VConsole from 'vconsole';
import { useEffect } from 'react';

function HelpCenter(props: any) {
  return <div className="help_center_box">{props.children}</div>;
}
export default HelpCenter;
