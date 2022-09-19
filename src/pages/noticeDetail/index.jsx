import { useState, useEffect } from 'react';
import { request } from 'umi';
import dayjs from 'dayjs';
import './index.less';

function NoticeDetail(props) {
  const [detailData, setDetailData] = useState({});
  const { id } = props.match.params;
  const getDetail = async () => {
    const res = await request(
      `${process.env.H5_BASE_URL}/api/pptoken/v1/notice/detail`,
      {
        params: {
          id,
        },
      },
    );
    if (res.code == 200) {
      setDetailData(res.data);
    }
  };
  useEffect(() => {
    getDetail();
  }, []);
  return (
    <div className="detail-box">
      <div className="content">
        <h1 className="datail_title">{detailData.title}</h1>
        <p className="datail_created">
          {detailData.released_at
            ? dayjs(detailData.released_at)
                .add(8, 'hour')
                .format('YYYY/MM/DD HH:mm:ss')
            : ''}
        </p>
        <div
          dangerouslySetInnerHTML={{ __html: detailData.content }}
          className="detail_content"
        ></div>
      </div>
    </div>
  );
}

export default NoticeDetail;
