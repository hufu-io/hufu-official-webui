import { useEffect, useState } from 'react';
import { List } from 'antd';
import { history, useIntl, setLocale, connect } from 'umi';
import InfiniteScroll from 'react-infinite-scroll-component';
import styles from './index.m.less';
import dayjs from 'dayjs';
import { formatUtcString } from '@/utils/fn';
import ComEmpty from '@/components/ComEmpty';
import ComLoading from '@/components/ComLoading';
function NoticeList(props: any) {
  const intl = useIntl();
  const { noticeList, loading } = props;
  //是否开启上拉加载标示
  const [loadMoreFlag, setLoadMoreFlag] = useState(true);
  // 页码
  const [pageNum, setPageNum] = useState(1);
  //获取列表
  const getList = async () => {
    if (loading) {
      return;
    }
    try {
      props.dispatch({
        type: 'global/getNoticeList',
        params: {
          first_sort: 1,
          lang: props.location.query.language == 'zh_CN' ? 1 : 2,
          status: 1,
          size: 15,
          page: pageNum,
          type: 2,
        },
        callback: (res: any) => {
          setPageNum(pageNum + 1);
          if (!res.pagination || res.pagination.hasNext == false)
            setLoadMoreFlag(false);
        },
      });
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    !props.location.query.language && setLocale('en_US');
    props.location.query.language && setLocale(props.location.query.language);
    getList();
  }, []);
  return (
    <div className={styles.notice_list_box}>
      {noticeList.list.length > 0 ? (
        <div className={styles.has_list_box}>
          <InfiniteScroll
            dataLength={noticeList.list.length}
            next={getList}
            hasMore={loadMoreFlag}
            loader={false}
            scrollThreshold={0.9}
          >
            <List
              header={
                <div>{intl.formatMessage({ id: 'NOTICE_CENTER_TITLE' })}</div>
              }
              dataSource={noticeList.list}
              renderItem={(item: any) => (
                <List.Item
                  key={item.id}
                  onClick={() => {
                    history.push(`/noticeCenter/details/${item.id}`);
                  }}
                >
                  <List.Item.Meta
                    title={<a>{item.title}</a>}
                    description={dayjs(formatUtcString(item.released_at))
                      .add(8, 'hour')
                      .format('YYYY/MM/DD HH:mm:ss')}
                  />
                </List.Item>
              )}
            />
          </InfiniteScroll>
        </div>
      ) : !loading ? (
        <ComEmpty msg={intl.formatMessage({ id: 'NOTICE_EMPTY_TEXT' })} />
      ) : null}
      {loading && <ComLoading />}
    </div>
  );
}
const mapStateToProps = (state: any) => {
  const {
    global: { noticeList },
    loading: { effects },
  } = state;
  return {
    noticeList,
    loading: effects['global/getNoticeList'],
  };
};
export default connect(mapStateToProps)(NoticeList);
