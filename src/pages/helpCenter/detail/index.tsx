import { useState, useEffect } from 'react';
import { useIntl, connect } from 'umi';
import ComEmpty from '@/components/ComEmpty';
import ComLoading from '@/components/ComLoading';
import styles from './index.m.less';

function HelpDetails(props: any) {
  const { getNoticeDetail, noticeDetail, loading } = props;
  const intl = useIntl();
  const { id } = props.match.params;
  const getDetail = async () => {
    getNoticeDetail({ id });
  };
  const {
    location: {
      query: { jump = false },
    },
  } = props;
  useEffect(() => {
    getDetail();
  }, []);
  return (
    <div className={styles.detail_box}>
      {loading ? (
        <ComLoading />
      ) : noticeDetail?.status == 1 ? (
        <div className={styles.has_detail}>
          {jump ? (
            <></>
          ) : (
            <p className={styles.datail_title}>{noticeDetail?.title}</p>
          )}
          <div
            dangerouslySetInnerHTML={{ __html: noticeDetail?.content }}
            className={styles.detail_content}
          ></div>
        </div>
      ) : (
        <ComEmpty msg={intl.formatMessage({ id: 'NOTICE_EMPTY_TEXT' })} />
      )}
    </div>
  );
}
const mapStateToProps = (state: any) => {
  const {
    global: { noticeDetail },
    loading: { effects },
  } = state;
  return {
    noticeDetail,
    loading: effects['global/getNoticeDetail'],
  };
};
const mapDispatchProps = (dispatch: any) => {
  return {
    getNoticeDetail(params: any) {
      dispatch({ type: 'global/getNoticeDetail', params });
    },
  };
};
export default connect(mapStateToProps, mapDispatchProps)(HelpDetails);
