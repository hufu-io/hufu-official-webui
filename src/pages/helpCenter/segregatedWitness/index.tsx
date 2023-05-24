import { useEffect } from 'react';
import ComLoading from '@/components/ComLoading';

// /helpCenter/segregatedWitness

function SegregatedWitness(props: any) {
  const {
    location: {
      query: { language = 'en_US' },
    },
    history,
  } = props;

  const goPage = () => {
    const idArr = process.env.isProd ? [51, 52] : [115, 116];
    history.push(
      `/helpCenter/detail/${
        language == 'zh_CN' ? idArr[0] : idArr[1]
      }?jump=true`,
    );
  };
  useEffect(() => {
    goPage();
  }, []);
  return <ComLoading />;
}

export default SegregatedWitness;
