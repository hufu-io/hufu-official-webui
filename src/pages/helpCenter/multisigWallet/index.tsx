import ComLoading from '@/components/ComLoading';
import { isZh } from '@/utils/fn';
import { useEffect } from 'react';

// /helpCenter/multisigWallet

function MultisigWallet(props: any) {
  const {
    location: {
      query: { language = 'en_US' },
    },
    history,
  } = props;

  const goPage = () => {
    const idArr = process.env.isProd ? [47, 48] : [113, 114];
    history.push(
      `/helpCenter/detail/${isZh(language) ? idArr[0] : idArr[1]}?jump=true`,
    );
  };
  useEffect(() => {
    goPage();
  }, []);
  return <ComLoading />;
}

export default MultisigWallet;
