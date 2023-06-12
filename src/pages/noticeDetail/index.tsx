import { useEffect } from 'react';
import { connect, useLocation } from 'umi';
import styles from './index.m.less';
import ComPcDetail from '@/components/ComPcDetail';

function NoticeDetail(props: ComObject) {
  const { getNoticeDetail, noticeDetail, loading } = props;
  const { id } = props.match.params;
  const getDetail = () => {
    getNoticeDetail({ id });
  };
  useEffect(() => {
    getDetail();
  }, []);
  return (
    <div className={styles.pcNoticeDetail}>
      <ComPcDetail data={noticeDetail} loading={loading} />
    </div>
  );
}

const mapStateToProps = (state: ComObject) => {
  const {
    global: { noticeDetail },
    loading: { effects },
  } = state;
  return {
    noticeDetail,
    loading: effects['global/getNoticeDetail'],
  };
};
const mapDispatchProps = (dispatch: ComFn) => {
  return {
    getNoticeDetail(params: ComObject) {
      dispatch({ type: 'global/getNoticeDetail', params });
    },
  };
};
export default connect(mapStateToProps, mapDispatchProps)(NoticeDetail);
