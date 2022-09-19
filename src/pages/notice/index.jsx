import './index.less';
import { request, useIntl, NavLink } from 'umi';
import { useState, useEffect } from 'react';
import { Pagination } from 'antd';
import dayjs from 'dayjs';

function Notice() {
  const intl = useIntl();

  const [announcements, setAnnouncements] = useState([]);
  const [pagination, setPagination] = useState({});
  const getList = async (params) => {
    const res = await request(
      `${process.env.H5_BASE_URL}/api/pptoken/v1/notice/list`,
      {
        params: {
          first_sort: 1,
          lang: localStorage.getItem('umi_locale') == 'zh_CN' ? 1 : 2,
          status: 1,
          size: 15,
          page: 1,
          ...params,
        },
      },
    );
    if (res) {
      setAnnouncements(res.list);
      setPagination(res.pagination);
    }
  };
  const handlePage = (page) => {
    getList({ page });
  };
  useEffect(() => {
    getList();
  }, []);
  return (
    <div className="noticeBox">
      <div className="content">
        <h1 className="title">{intl.formatMessage({ id: 'NOTICE_TITLE' })}</h1>
        <ul className="notice-box">
          {announcements.map((v) => {
            return (
              <li key={v.id}>
                <NavLink to={`/noticeDetail/${v.id}`}>
                  {v.title}
                  &nbsp; &nbsp;
                  <span className="date">
                    (
                    {dayjs(v.released_at)
                      .add(8, 'hour')
                      .format('YYYY/MM/DD HH:mm:ss')}
                    )
                  </span>
                </NavLink>
              </li>
            );
          })}
        </ul>
        <Pagination
          total={pagination.totalRecord || 0}
          defaultPageSize={15}
          current={pagination.currentPage || 1}
          onChange={handlePage}
        />
      </div>
    </div>
  );
}

export default Notice;
