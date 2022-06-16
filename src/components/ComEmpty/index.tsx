import emptyState from '@/assets/noticeCenter/empty_state.svg';
import './index.less';
function ComEmpty(props: any) {
  const { msg } = props;
  return (
    <div className="empty_state_box">
      <div className="content_box">
        <img src={emptyState} />
        <p>{msg ? msg : '当前暂无数据'}</p>
      </div>
    </div>
  );
}

export default ComEmpty;
