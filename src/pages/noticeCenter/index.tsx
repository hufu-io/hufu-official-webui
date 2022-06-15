import { useEffect } from 'react';
import { useIntl } from 'umi';
import './index.less';
function NoticeCenter(props: any) {
  const intl = useIntl();

  useEffect(() => {}, []);
  return (
    <div className="notice_center_box">
      <div className="title_box">
        <img src={require('@/assets/noticeCenter/left.png')} />
        <h1 className="title">
          {intl.formatMessage({ id: 'NOTICE_CENTER_TITLE' })}
        </h1>
      </div>
      <div>{props.children}</div>
    </div>
  );
}

export default NoticeCenter;
