import { useState, useEffect } from 'react';
import { useIntl, connect, useLocation } from 'umi';
import ComEmpty from '@/components/ComEmpty';
import ComLoading from '@/components/ComLoading';
import './index.less';

function PhoneIntroduce(props: any) {
  const { getNoticeDetail, noticeDetail, loading } = props;
  const intl = useIntl();
  const location: any = useLocation();
  const { language = 'en_US' } = location.query;
  const idArr = process.env.DEPLOY_ENV == 'prod' ? [38, 37] : [106, 105];
  const getDetail = async () => {
    getNoticeDetail({ id: language == 'en_US' ? idArr[0] : idArr[1] });
  };
  useEffect(() => {
    getDetail();
  }, []);

  return (
    <div className="detail_box">
      {loading ? (
        <ComLoading />
      ) : noticeDetail?.status == 1 ? (
        <div className="has_detail">
          <div
            dangerouslySetInnerHTML={{ __html: noticeDetail?.content }}
            className="detail_content"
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
export default connect(mapStateToProps, mapDispatchProps)(PhoneIntroduce);
