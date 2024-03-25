import ComEmpty from '@/components/ComEmpty';
import ComLoading from '@/components/ComLoading';
import { isZh } from '@/utils/fn';
import { useEffect } from 'react';
import { connect, useIntl, useLocation } from 'umi';
import styles from './index.m.less';

function TronDetail(props: any) {
  const { getNoticeDetail, noticeDetail, loading } = props;
  const intl = useIntl();

  const idArr = process.env.isProd ? [71, 70] : [155, 154];
  const location: any = useLocation();
  const { language = 'en_US' } = location.query;

  const getDetail = async () => {
    getNoticeDetail({
      id: !isZh(language) ? idArr[0] : idArr[1],
    });
  };

  useEffect(() => {
    getDetail();
  }, []);

  return (
    <div className={styles.detail_box}>
      {loading ? (
        <ComLoading />
      ) : noticeDetail?.status == 1 ? (
        <div className={styles.has_detail}>
          <p className={styles.datail_title}>{noticeDetail?.title}</p>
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
export default connect(mapStateToProps, mapDispatchProps)(TronDetail);
