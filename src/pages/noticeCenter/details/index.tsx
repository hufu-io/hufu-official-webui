import { useState, useEffect } from 'react';
import { request } from 'umi';
import { DetailType } from '../ts/type';
import { timeFilter } from '../const/fn';
import './index.less';

function NoticeDetails(props: any) {
  const { id } = props.match.params;
  const [detailData, setDetailData] = useState<DetailType>({});
  const getDetail = () => {
    request('/api/notice/detail', {
      params: {
        id,
      },
    }).then((res) => {
      setDetailData(res.data);
    });
  };
  useEffect(() => {
    getDetail();
  }, []);
  return (
    <div className="detail_box">
      <p className="datail_title">{detailData.title}</p>
      <p className="datail_created">
        {detailData.created_at ? timeFilter(detailData.created_at) : ''}
      </p>
      <div
        dangerouslySetInnerHTML={{ __html: detailData.content }}
        className="detail_content"
      ></div>
    </div>
  );
}

export default NoticeDetails;
