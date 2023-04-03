import { useEffect, useState } from 'react';
import ComLoading from '@/components/ComLoading';
import styles from './index.m.less';
function SafetyWarning(props: any) {
  const {
    location: {
      query: { language = 'en_US' },
    },
    history,
  } = props;
  const goPage = () => {
    history.push(`/helpCenter/detail/${language == 'zh_CN' ? '42' : '43'}`);
  };
  useEffect(() => {
    goPage();
  }, []);
  return <ComLoading className={styles.loading} />;
}

export default SafetyWarning;
