import ComScrollList from '@/components/ComScrollList';
import { isZh } from '@/utils/fn';
import { List } from 'antd';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { connect, history, setLocale, useIntl } from 'umi';
import styles from './index.m.less';
function HelpList(props: any) {
  const intl = useIntl();
  const { noticeList, loading } = props;

  //是否开启上拉加载标示
  const [loadMoreFlag, setLoadMoreFlag] = useState(true);
  // 页码
  const [pageNum, setPageNum] = useState(1);
  //获取列表
  const getList = async () => {
    if (loading) {
      return;
    }
    // setLoading(true);
    try {
      props.dispatch({
        type: 'global/getNoticeList',
        params: {
          first_sort: 3,
          lang: isZh(props.location.query.language) ? 1 : 2,
          status: 1,
          size: 15,
          page: pageNum,
          type: 2,
        },
        callback: (res: any) => {
          setPageNum(pageNum + 1);
          if (!res.pagination || res.pagination.hasNext == false)
            setLoadMoreFlag(false);
        },
      });
    } catch (error) {
      console.log(error);
    }
  };
  const renderChildren = (item: ComObject) => {
    return (
      <List.Item
        key={item.id}
        onClick={() => {
          history.push(`/helpCenter/detail/${item.id}`);
        }}
      >
        <List.Item.Meta
          title={<a>{item.title}</a>}
          description={dayjs(item.released_at)
            .local()
            .format('YYYY/MM/DD HH:mm:ss')}
        />
      </List.Item>
    );
  };
  useEffect(() => {
    if (props.location.query.language) {
      const language = isZh(props.location.query.language)
        ? 'zh_CN'
        : props.location.query.language;
      setLocale(language);
    } else {
      setLocale('en_US');
    }

    getList();
  }, []);
  return (
    <div className={styles.help_list_box}>
      <ComScrollList
        list={noticeList}
        loading={loading}
        next={getList}
        hasMore={loadMoreFlag}
        title={intl.formatMessage({ id: 'HELP_TITLE' })}
        renderChildren={renderChildren}
        emptyMsg={intl.formatMessage({ id: 'NOTICE_EMPTY_TEXT' })}
      />
    </div>
  );
}
const mapStateToProps = (state: any) => {
  const {
    global: { noticeList },
    loading: { effects },
  } = state;
  return {
    noticeList,
    loading: effects['global/getNoticeList'],
  };
};
export default connect(mapStateToProps)(HelpList);
