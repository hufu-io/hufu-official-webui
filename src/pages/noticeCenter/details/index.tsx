import { useState, useEffect } from 'react';
import { request, useIntl } from 'umi';
import { DetailType } from '@/utils/type';
import { formatUtcString } from '@/utils/fn';
import ComEmpty from '@/components/ComEmpty';
import dayjs from 'dayjs';
import './index.less';

function NoticeDetails(props: any) {
  const intl = useIntl();
  const { id } = props.match.params;
  const [detailData, setDetailData] = useState<DetailType>({});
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
    <div className="detail_box">
      {detailData.status == 1 ? (
        <div className="has_detail">
          <p className="datail_title">{detailData.title}</p>
          <p className="datail_created">
            {detailData.released_at
              ? dayjs(formatUtcString(detailData.released_at))
                  .add(8, 'hour')
                  .format('YYYY/MM/DD HH:mm:ss')
              : ''}
          </p>
          <div
            dangerouslySetInnerHTML={{ __html: detailData.content }}
            className="detail_content"
            // style={{
            //   wordBreak:
            //     localStorage.getItem('umi_locale') == 'zh_CN'
            //       ? 'break-all'
            //       : 'normal',
            // }}
          ></div>
        </div>
      ) : (
        <ComEmpty msg={intl.formatMessage({ id: 'NOTICE_EMPTY_TEXT' })} />
      )}
    </div>
  );
}

export default NoticeDetails;
