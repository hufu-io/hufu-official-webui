import { useEffect } from 'react';
import ComLoading from '@/components/ComLoading';

// /helpCenter/multisigWallet

function MultisigWallet(props: any) {
  const {
    location: {
      query: { language = 'en_US' },
    },
    history,
  } = props;
  console.log(1);

  const goPage = () => {
    const idArr = process.env.isProd ? [47, 48] : [113, 114];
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

export default MultisigWallet;
