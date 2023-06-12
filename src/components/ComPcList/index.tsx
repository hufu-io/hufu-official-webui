import { Pagination } from 'antd';
import styles from './index.m.less';
import ComLoading from '@/components/ComLoading';
import dayjs from 'dayjs';
import { NavLink, useIntl } from 'umi';
import ComEmpty from '@/components/ComEmpty';

type Props = {
  title?: string;
  loading?: boolean;
  list: ComObject;
  emptyMsg?: string;
  pagination: ComObject;
  handlePage?: ComFn;
  renderChildren: ComFn;
};

function ComPcList(props: Props) {
  const {
    title,
    loading,
    list,
    emptyMsg,
    pagination,
    handlePage,
    renderChildren,
  } = props;
  const intl = useIntl();

  return (
    <div className={styles.noticeBox}>
      <div className={styles.content}>
        <h1 className={styles.title}>{title}</h1>
        {loading ? (
          <ComLoading />
        ) : list.list.length > 0 ? (
          <ul className={styles.notice_box}>
            {list.list.map((v: any) => {
              return renderChildren(v);
            })}
          </ul>
        ) : (
          <ComEmpty
            className={styles.empty}
            msg={
              emptyMsg
                ? emptyMsg
                : intl.formatMessage({ id: 'NOTICE_EMPTY_TEXT' })
            }
          />
        )}
        {list.list.length > 0 ? (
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

export default ComPcList;
