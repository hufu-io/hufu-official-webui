import styles from './index.m.less';
import InfiniteScroll from 'react-infinite-scroll-component';
import { List } from 'antd';
import ComEmpty from '@/components/ComEmpty';
import ComLoading from '@/components/ComLoading';
type Props = {
  title: string;
  list: ComObject;
  loading: boolean;
  hasMore: boolean;
  emptyMsg: string;
  next: ComFn;
  renderChildren: ComFn;
};

function ComScrollList(props: Props) {
  const { list, loading, hasMore, title, emptyMsg, next, renderChildren } =
    props;
  return (
    <div className={styles.scrollListBox}>
      {list.list.length > 0 ? (
        <div className={styles.has_list_box}>
          <InfiniteScroll
            dataLength={list.list.length}
            next={next}
            hasMore={hasMore}
            loader={false}
            scrollThreshold={0.9}
          >
            <List
              header={<div>{title}</div>}
              dataSource={list.list}
              renderItem={(item: any) => renderChildren(item)}
            />
          </InfiniteScroll>
        </div>
      ) : !loading ? (
        <ComEmpty msg={emptyMsg} />
      ) : null}
      {loading && <ComLoading />}
    </div>
  );
}

export default ComScrollList;
