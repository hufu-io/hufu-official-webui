import NoticeSwiper from '@/components/business/NoticeSwiper';
import { isZh } from '@/utils/fn';
import { useEffect, useState } from 'react';
import { connect, getLocale, useIntl } from 'umi';
import AppNav from './components/appNav';
import DappSwiper from './components/dappSwiper';
import DownLink from './components/downLink';
import NftGrid from './components/nftGrid';
import UserMap from './components/userMap';
import './index.less';

function Home(props: any) {
  const { homeNoticeList } = props;
  const intl = useIntl();
  const [alertFlag, setAlertFlag] = useState(true);
  const getList = () => {
    props.dispatch({
      type: 'global/getHomeNoticeList',
      params: {
        lang: isZh(getLocale()) ? 1 : 2,
      },
    });
  };

  useEffect(() => {
    getList();
  }, []);
  return (
    <div className="home_page">
      {homeNoticeList.length > 0 && alertFlag ? (
        <NoticeSwiper
          noticeList={homeNoticeList}
          handleClose={() => {
            setAlertFlag(false);
          }}
        />
      ) : null}
      <AppNav />
      {/*NFT*/}
      <NftGrid />
      {/* swiper */}
      <DappSwiper />
      {/* 地图 */}
      <UserMap />
      {/* 底部app下载导航 */}
      <DownLink />
    </div>
  );
}
const mapStateToProps = (state: any) => {
  const {
    global: { homeNoticeList },
  } = state;
  return {
    homeNoticeList,
  };
};
export default connect(mapStateToProps)(Home);
