import 'antd/dist/antd.css';
import './index.less';
import DappSwiper from './components/dappSwiper';
import AppNav from './components/appNav';
import NftGrid from './components/nftGrid';
import UserMap from './components/userMap';
import NoticeSwiper from '@/components/business/NoticeSwiper';
import DownLink from './components/downLink';
import { useIntl, connect } from 'umi';
import { useState, useEffect } from 'react';

function Home(props: any) {
  const { homeNoticeList } = props;
  const intl = useIntl();
  const [alertFlag, setAlertFlag] = useState(true);
  const getList = () => {
    props.dispatch({
      type: 'global/getHomeNoticeList',
      params: {
        lang: localStorage.getItem('umi_locale') == 'zh_CN' ? 1 : 2,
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
