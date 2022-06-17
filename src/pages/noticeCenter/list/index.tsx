import { useEffect, useState } from 'react';
import { List } from 'antd';
import { request, NavLink, useIntl, setLocale } from 'umi';
import InfiniteScroll from 'react-infinite-scroll-component';
import './index.less';
import { DataType } from '../ts/type';
import dayjs from 'dayjs';
import { formatUtcString } from '../const/fn';
import ComEmpty from '@/components/ComEmpty';
function NoticeList(props: any) {
  const base =
    process.env.NODE_ENV == 'development' ? '/api' : 'https://m-ap.ambt.art';
  const intl = useIntl();
  // 通知列表
  const [noticeList, setNoticeList] = useState<DataType[]>([]);
  // 加载标示
  const [loading, setLoading] = useState(false);
  //是否开启上拉加载标示
  const [loadMoreFlag, setLoadMoreFlag] = useState(true);
  // 页码
  const [pageNum, setPageNum] = useState(1);
  //获取列表
  const getList = async () => {
    if (loading) {
      return;
    }
    setLoading(true);
    try {
      const res = await request(`${base}/api/pptoken/v1/notice/list`, {
        params: {
          first_sort: 1,
          lang: props.location.query.language == 'zh-CN' ? 1 : 2,
          status: 1,
          size: 15,
          page: pageNum,
        },
      });
      if (res.list) {
        const oldList = noticeList;
        setNoticeList([...oldList, ...res.list]);
        setLoading(false);
        setPageNum(pageNum + 1);
        if (res.pagination.hasNext == false) setLoadMoreFlag(false);
      }
    } catch (error) {
      setLoading(false);
    }
  };
  useEffect(() => {
    !props.location.query.language && setLocale('en-US');
    props.location.query.language && setLocale(props.location.query.language);
    console.log(process.env.NODE_ENV);

    getList();
  }, []);
  return (
    <div id="notice_list_box">
      {noticeList.length > 0 ? (
        <div className="has_list_box">
          <InfiniteScroll
            dataLength={noticeList.length}
            next={getList}
            hasMore={loadMoreFlag}
            loader={false}
            scrollThreshold={0.9}
          >
            <List
              header={
                <div>{intl.formatMessage({ id: 'NOTICE_CENTER_TITLE' })}</div>
              }
              dataSource={noticeList}
              renderItem={(item) => (
                <List.Item key={item.id}>
                  <List.Item.Meta
                    title={
                      <NavLink to={`/noticeCenter/details/${item.id}`}>
                        {item.title}
                      </NavLink>
                    }
                    description={dayjs(formatUtcString(item.released_at))
                      .add(8, 'hour')
                      .format('YYYY/MM/DD HH:mm:ss')}
                  />
                </List.Item>
              )}
            />
          </InfiniteScroll>
        </div>
      ) : (
        <ComEmpty msg={intl.formatMessage({ id: 'NOTICE_EMPTY_TEXT' })} />
      )}
    </div>
  );
}

export default NoticeList;
