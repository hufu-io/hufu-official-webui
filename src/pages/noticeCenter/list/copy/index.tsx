import { useEffect, useState } from 'react';
import { List } from 'antd';
import { request } from 'umi';
import { NavLink } from 'umi';
import InfiniteScroll from 'react-infinite-scroll-component';
import './index.less';
import { DataType } from '../ts/type';
import { timeFilter } from '../const/fn';
import emptyState from '@/assets/noticeCenter/empty_state.svg';
function NoticeList(props: any) {
  // 通知列表
  const [noticeList, setNoticeList] = useState<DataType[]>([]);
  // 加载标示
  const [loading, setLoading] = useState(false);
  //是否开启上拉加载标示
  const [loadMoreFlag, setLoadMoreFlag] = useState(true);
  // 页码
  const [pageNum, setPageNum] = useState(1);
  //获取列表
  const getList = () => {
    if (loading) {
      return;
    }
    setLoading(true);
    request('/api/notice/list', {
      params: {
        first_sort: 1,
        lang: props.location.query.language == 'zh-CN' ? 1 : 2,
        status: 1,
        size: 15,
        page: pageNum,
      },
    }).then((res) => {
      const oldList = noticeList;
      setNoticeList([...oldList, ...res.list]);
      setLoading(false);
      //setPageNum(pageNum + 1)
      if (res.pagination.hasNext == false) setLoadMoreFlag(false);
    });
  };

  useEffect(() => {
    getList();
  }, []);
  return (
    <div id="notice_list_box">
      {noticeList.length > 0 ? (
        <div className="has_list_box">
          <InfiniteScroll
            dataLength={noticeList.length}
            next={getList}
            //hasMore={loadMoreFlag}
            hasMore={true}
            loader={false}
            scrollableTarget="notice_list_box"
          >
            <List
              header={<div>重要公告</div>}
              dataSource={noticeList}
              renderItem={(item) => (
                <List.Item key={item.id}>
                  <List.Item.Meta
                    title={
                      <NavLink to={`/noticeCenter/details/${item.id}`}>
                        {item.title}
                      </NavLink>
                    }
                    description={timeFilter(item.created_at)}
                  />
                </List.Item>
              )}
            />
          </InfiniteScroll>
        </div>
      ) : (
        <div className="empty_state_box">
          <div className="content_box">
            <img src={emptyState} />
            <p>当前暂无数据</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default NoticeList;
