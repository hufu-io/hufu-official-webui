import dayjs from 'dayjs';
import ComLoading from '@/components/ComLoading';
import styles from './index.m.less';

type Props = {
  data: ComObject;
  loading: boolean;
};

function ComPcDetail(props: Props) {
  const { data, loading } = props;
  return (
    <div className={styles.detail_box}>
      {loading ? (
        <ComLoading />
      ) : (
        <div className={styles.content}>
          <h1 className={styles.datail_title}>{data.title}</h1>
          <p className={styles.datail_created}>
            {data.released_at
              ? dayjs(data.released_at)
                  .add(8, 'hour')
                  .format('YYYY/MM/DD HH:mm:ss')
              : ''}
          </p>
          <div
            dangerouslySetInnerHTML={{ __html: data.content }}
            className={styles.detail_content}
          ></div>
        </div>
      )}
    </div>
  );
}

export default ComPcDetail;
