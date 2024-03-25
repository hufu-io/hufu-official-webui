import ComLoading from '@/components/ComLoading';
import { isZh } from '@/utils/fn';
import { useEffect } from 'react';
import styles from './index.m.less';

//url /helpCenter/safetyWarning

function SafetyWarning(props: any) {
  const {
    location: {
      query: { language = 'en_US' },
    },
    history,
  } = props;

  const goPage = () => {
    const idArr = process.env.isProd ? [42, 43] : [109, 110];
    history.push(`/helpCenter/detail/${isZh(language) ? idArr[0] : idArr[1]}`);
  };
  useEffect(() => {
    goPage();
  }, []);
  return <ComLoading className={styles.loading} />;
}

export default SafetyWarning;
