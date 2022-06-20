import './index.less';
import VConsole from 'vconsole';

function NoticeCenter(props: any) {
  const vConsole = new VConsole();

  return <div className="notice_center_box">{props.children}</div>;
}
export default NoticeCenter;
