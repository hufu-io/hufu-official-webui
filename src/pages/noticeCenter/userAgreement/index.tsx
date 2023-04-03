import { useEffect, useState } from 'react';
import ComLoading from '@/components/ComLoading';
function UserAgreement(props: any) {
  const {
    location: {
      query: { language = 'en_US' },
    },
    history,
  } = props;
  const goPage = () => {
    history.push(`/noticeCenter/details/${language == 'zh_CN' ? '45' : '46'}`);
  };
  useEffect(() => {
    goPage();
  }, []);
  return <ComLoading />;
}
export default UserAgreement;
