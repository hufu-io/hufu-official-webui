import ComPcList from '@/components/ComPcList';
import { isZh } from '@/utils/fn';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { NavLink, connect, getLocale, useIntl } from 'umi';
import styles from './index.m.less';
function Notice(props: ComObject) {
  const { noticeList, loading } = props;
  const intl = useIntl();
  const [pagination, setPagination] = useState({});
  const getList = async (params?: ComObject) => {
    props.dispatch({
      type: 'global/getNoticeList',
      params: {
        first_sort: 3,
        lang: isZh(getLocale()) ? 1 : 2,
        status: 1,
        size: 15,
        page: 1,
        type: 1,
        ...params,
      },
      callback: (res: ComObject) => {
        setPagination(res.pagination);
      },
    });
  };
  const renderChildren = (item: ComObject) => {
    return (
      <li key={item.id}>
        <NavLink to={`/pcHelpCenterDetail/${item.id}`}>
          {item.title}
          &nbsp; &nbsp;
          <span className={styles.date}>
            ({dayjs(item.released_at).local().format('YYYY/MM/DD HH:mm:ss')})
          </span>
        </NavLink>
      </li>
    );
  };
  const handlePage = (page: number) => {
    getList({ page });
  };
  useEffect(() => {
    getList();
  }, []);
  return (
    <div className={styles.pcHelpCenter}>
      <ComPcList
        title={intl.formatMessage({ id: 'HELP_TITLE' })}
        loading={loading}
        list={noticeList}
        pagination={pagination}
        handlePage={handlePage}
        renderChildren={renderChildren}
      />
    </div>
  );
}
const mapStateToProps = (state: ComObject) => {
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
