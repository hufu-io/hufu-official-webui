import { useIntl, NavLink, connect } from 'umi';
import { useState, useEffect } from 'react';
import { Pagination } from 'antd';
import dayjs from 'dayjs';
import ComEmpty from '@/components/ComEmpty';
import styles from './index.m.less';
import ComLoading from '@/components/ComLoading';

function Notice(props) {
  const { noticeList, loading } = props;
  const intl = useIntl();
  const [pagination, setPagination] = useState({});
  const getList = async (params) => {
    props.dispatch({
      type: 'global/getNoticeList',
      params: {
        first_sort: 3,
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
    <div className={styles.noticeBox}>
      <div className={styles.content}>
        <h1 className={styles.title}>
          {intl.formatMessage({ id: 'HELP_TITLE' })}
        </h1>
        {loading ? (
          <ComLoading />
        ) : noticeList.list.length > 0 ? (
          <ul className={styles.notice_box}>
            {noticeList.list.map((v) => {
              return (
                <li key={v.id}>
                  <NavLink to={`/pcHelpCenterDetail/${v.id}`}>
                    {v.title}
                    &nbsp; &nbsp;
                    <span className={styles.date}>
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
            className={styles.empty}
            msg={intl.formatMessage({ id: 'NOTICE_EMPTY_TEXT' })}
          />
        )}
        {noticeList.list.length > 0 ? (
          <Pagination
            total={pagination.totalRecord || 0}
            defaultPageSize={pagination.pageSize || 15}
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
    loading: { effects },
  } = state;
  return {
    noticeList,
    loading: effects['global/getNoticeList'],
  };
};

export default connect(mapStateToProps)(Notice);
