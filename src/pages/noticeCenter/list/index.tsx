import { useEffect, useState } from 'react';
import { List } from 'antd';
import { request } from 'umi';
import './index.less';
function NoticeList(props: any) {
  // 通知列表
  const [noticeList, setNoticeList] = useState<object[]>([]);
  // 页码
  const [pageNum, setPageNum] = useState(1);
  //获取列表
  const getList = async () => {
    await request('/api/notice/list', {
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
    });
  };
  // 时间过滤器
  const timeFilter = (time: string) => {
    const date = time.slice(0, time.indexOf('T')).split('-').join('/');
    const H_M = time.slice(time.indexOf('T') + 1, time.indexOf('Z'));
    return `${date}    ${H_M}`;
  };
  useEffect(() => {
    getList();
    timeFilter('2022-04-25T09:04:53Z');
  }, []);
  return (
    <div className="notice_list_box">
      <List
        header={<div>重要公告</div>}
        dataSource={noticeList}
        renderItem={(item) => (
          <List.Item key={item.id}>
            <List.Item.Meta
              title={<p>{item.title}</p>}
              description={timeFilter(item.created_at)}
            />
          </List.Item>
        )}
      />
    </div>
  );
}

export default NoticeList;
