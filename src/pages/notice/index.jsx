import { useIntl, NavLink, connect } from 'umi';
import { useState, useEffect } from 'react';
import { Pagination } from 'antd';
import dayjs from 'dayjs';
import ComEmpty from '@/components/ComEmpty';
import './index.less';

function Notice(props) {
  const { noticeList } = props;
  const intl = useIntl();
  const [pagination, setPagination] = useState({});
  const getList = async (params) => {
    props.dispatch({
      type: 'global/getNoticeList',
      params: {
        first_sort: 1,
        lang: localStorage.getItem('umi_locale') == 'zh_CN' ? 1 : 2,
        status: 1,
        size: 15,
        page: 1,
        type: 1,
        ...params,
      },
      callback: (res) => {
        setPagination(res.pagination);
      },
    });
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
        {noticeList.list.length > 0 ? (
          <ul className="notice-box">
            {noticeList.list.map((v) => {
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
        ) : (
          <ComEmpty
            className="empty"
            msg={intl.formatMessage({ id: 'NOTICE_EMPTY_TEXT' })}
          />
        )}
        {noticeList.list.length > 0 ? (
          <Pagination
            total={pagination.totalRecord || 0}
            defaultPageSize={15}
            current={pagination.currentPage || 1}
            onChange={handlePage}
          />
        ) : null}
      </div>
    </div>
  );
}
const mapStateToProps = (state) => {
  const {
    global: { noticeList },
  } = state;
  return {
    noticeList,
  };
};

export default connect(mapStateToProps)(Notice);
