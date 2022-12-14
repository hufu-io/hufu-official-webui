import { useState, useEffect } from 'react';
import { connect } from 'umi';
import dayjs from 'dayjs';
import ComLoading from '@/components/ComLoading';
import './index.less';

function NoticeDetail(props) {
  const { getNoticeDetail, noticeDetail, loading } = props;
  const { id } = props.match.params;
  const getDetail = async () => {
    getNoticeDetail({ id });
  };
  useEffect(() => {
    getDetail();
  }, []);
  return (
    <div className="detail-box">
      {loading ? (
        <ComLoading />
      ) : (
        <div className="content">
          <h1 className="datail_title">{noticeDetail.title}</h1>
          <p className="datail_created">
            {noticeDetail.released_at
              ? dayjs(noticeDetail.released_at)
                  .add(8, 'hour')
                  .format('YYYY/MM/DD HH:mm:ss')
              : ''}
          </p>
          <div
            dangerouslySetInnerHTML={{ __html: noticeDetail.content }}
            className="detail_content"
          ></div>
        </div>
      )}
    </div>
  );
}

const mapStateToProps = (state) => {
  const {
    global: { noticeDetail },
    loading: { effects },
  } = state;
  return {
    noticeDetail,
    loading: effects['global/getNoticeDetail'],
  };
};
const mapDispatchProps = (dispatch) => {
  return {
    getNoticeDetail(params) {
      dispatch({ type: 'global/getNoticeDetail', params });
    },
  };
};
export default connect(mapStateToProps, mapDispatchProps)(NoticeDetail);
