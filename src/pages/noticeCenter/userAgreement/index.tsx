import ComLoading from '@/components/ComLoading';
import { isZh } from '@/utils/fn';
import { useEffect } from 'react';

//url /noticeCenter/userAgreement

function UserAgreement(props: any) {
  const {
    location: {
      query: { language = 'en_US' },
    },
    history,
  } = props;
  const goPage = () => {
    const idArr = process.env.isProd ? [45, 46] : [111, 112];
    history.push(
      `/noticeCenter/details/${isZh(language) ? idArr[0] : idArr[1]}`,
    );
  };
  useEffect(() => {
    goPage();
  }, []);
  return <ComLoading />;
}
export default UserAgreement;
