import 'antd/dist/antd.css';
import './index.less';
import { Row, Col } from 'antd';
import ComNtfGrid from '@/components/ComNtfGrid';
import ComSwiper from '@/components/ComSwiper';
import ComAppLink from '@/components/business/ComAppLink';
import { useIntl, connect, NavLink } from 'umi';
import { useState, useEffect } from 'react';
import {
  COMSWIPER_SLIDE_TEXTS,
  HOME_APP_INTRODUCE_TEXTS,
  HOME_NFT_GRID_DOWN_TEXTS,
  NTF_GRID_DATA,
  GRID_NUM,
  HOME_MAP_DATA,
} from '@/utils/constants';
import rightArrow from '@/assets/right-arrow.svg';
import NoticeSwiper from '@/components/business/NoticeSwiper';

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
      {/* app介绍 */}
      <div className="app_nav_box">
        <Row wrap={true} align="middle">
          <Col sm={24} md={13}>
            <h1>{intl.formatMessage({ id: 'HOME_APP_INTRODUCE_TITLE' })}</h1>
            <ul className="features -blue">
              {HOME_APP_INTRODUCE_TEXTS.map((v) => {
                return (
                  <li className="features__item" key={v}>
                    <Row gutter={10} justify="center">
                      <Col span={2}>
                        <img
                          src={require('@/assets/check_mark2.png')}
                          alt=""
                          className="features_icon"
                        />
                      </Col>
                      <Col xs={22} sm={15} md={22}>
                        <div className="features__text"> {v}</div>
                      </Col>
                    </Row>
                  </li>
                );
              })}
            </ul>
            <ComAppLink />
            <div className="go_normal">
              <NavLink to={'/metaverse'}>
                {intl.formatMessage({ id: 'GO_METAVERSE_DOWN' })}
              </NavLink>
              <img src={rightArrow} alt="" />
            </div>
          </Col>
          <Col sm={24} md={11} style={{ zIndex: '-1' }}>
            <img
              src={require('@/assets/wallet-image.png')}
              style={{ width: '100%' }}
            />
          </Col>
        </Row>
      </div>
      {/*NFT*/}
      <div className="section-heading wrapper">
        <h2 className="section-heading__title">
          {intl.formatMessage({ id: 'HOME_NFT_GRID_TITLE' })}
        </h2>
        <p className="section-heading__text">
          {intl.formatMessage({ id: 'HOME_NFT_GRID_SUBTITLE' })}
        </p>
        <div className="com_nft_grid_box">
          <ComNtfGrid data={NTF_GRID_DATA} gridNum={GRID_NUM} />
        </div>

        <Row
          gutter={48}
          justify="center"
          style={{ marginTop: '4rem' }}
          className="bft_down_texts"
        >
          {HOME_NFT_GRID_DOWN_TEXTS.map((v) => {
            return (
              <Col
                sm={24}
                md={24}
                lg={7}
                style={{ textAlign: 'left', width: '100%' }}
                key={v.title}
              >
                <h3 className="token-feature__title">{v.title}</h3>
                <p className="token-feature__text">{v.text}</p>
              </Col>
            );
          })}
        </Row>
      </div>
      {/* swiper */}
      <div className="dapps">
        <header className="section-heading wrapper">
          <h2 className="section-heading__title">
            {intl.formatMessage({ id: 'HOME_SWIPER_TITLE' })}
          </h2>
          <p className="section-heading__text">
            {intl.formatMessage({ id: 'HOME_SWIPER_SUBTITLE' })}
          </p>
        </header>
        <ComSwiper dataSource={COMSWIPER_SLIDE_TEXTS} />
      </div>
      {/* 地图 */}
      <div className="map">
        {HOME_MAP_DATA.map((v, i) => {
          return (
            <div className={`card card--${i + 1}`} key={v.img}>
              <div>
                <img
                  src={require(`@/assets/${v.img}`)}
                  alt="cryptouser-katie"
                />
              </div>
              <div className="copy">
                <div>
                  <span>
                    {v.from}
                    <span className="username">{v.name}</span>
                  </span>
                  <span className="alt-text currency">{v.currency}</span>
                </div>
                <div>
                  <span className="alt-text shortAddress">${v.token}</span>
                  <span className="alt-text longAddress">${v.token}</span>
                  <span className="alt-text currency">{v.money}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {/* 底部app下载导航 */}
      <div id="signup" className="signup">
        <div className="signup__header">
          <div className="signup__copyContainer">
            <h2 className="signup__heading">Get APLink Wallet</h2>
            <p className="large">
              {intl.formatMessage({ id: 'HOME_APP_INTRODUCE_TITLE' })}
            </p>
          </div>
          <div className="signup__buttonContainer">
            <ComAppLink />
          </div>
        </div>
        <div className="signup-features">
          <div className="signup-features__image">
            <img src={require('@/assets/wallet-signup.png')} alt="mobile" />
          </div>
          <div className="signup-features__features">
            <ul className="features -white">
              {HOME_APP_INTRODUCE_TEXTS.map((v) => {
                return (
                  <li className="features__item" key={v}>
                    <span>
                      <img
                        src={require('@/assets/check_mark.png')}
                        alt=""
                        className="features_icon"
                        style={{ marginRight: '1.5rem' }}
                      />
                    </span>
                    {v}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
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
