import { useEffect } from 'react';
import ComLoading from '@/components/ComLoading';
import styles from './index.m.less';
import { useIntl, connect, useLocation } from 'umi';
import ComEmpty from '@/components/ComEmpty';

function SafetyWarning(props: any) {
  const { getNoticeDetail, noticeDetail, loading } = props;
  const intl = useIntl();

  const {
    location: {
      query: { language = 'en_US' },
    },
    history,
  } = props;
  //   const goPage = () => {
  //     history.push(`/helpCenter/detail/${language == 'zh_CN' ? '42' : '43'}`);
  //   };
  const getDetail = async () => {
    getNoticeDetail({ id: language == 'zh_CN' ? 42 : 43 });
  };
  useEffect(() => {
    // goPage();
    getDetail();
  }, []);
  return (
    <div>
      {loading ? (
        <ComLoading />
      ) : noticeDetail?.status == 1 ? (
        <div className={styles.has_detail}>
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
export default connect(mapStateToProps, mapDispatchProps)(SafetyWarning);
