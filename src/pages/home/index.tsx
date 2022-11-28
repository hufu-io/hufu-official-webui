import 'antd/dist/antd.css';
import './index.less';
import { Row, Col } from 'antd';
import ComNtfGrid from '@/components/ComNtfGrid';
import { NTF_GRID_DATA, GRID_NUM, HOME_MAP_DATA } from '@/utils/constants';
import ComSwiper from '@/components/ComSwiper';
import ComAppLink from '@/components/ComAppLink';
import { useIntl, request, NavLink, connect } from 'umi';
import Marquee from 'react-fast-marquee';
import { useState, useEffect } from 'react';
import { isMobile } from '@/utils/constants';
import Swiper from 'swiper/js/swiper.js';
import 'swiper/css/swiper.min.css';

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
  const resetSwiper = (length: number) => {
    new Swiper('.scrollY', {
      loop: true,
      loopAdditionalSlides: 1,
      slidesPerView: 1,
      direction: 'vertical',
      observer: true,
      autoplay:
        length > 1
          ? {
              delay: 2000,
              pauseOnMouseEnter: true,
              disableOnInteraction: false,
            }
          : false,
    });
  };
  useEffect(() => {
    resetSwiper(homeNoticeList.length);
  }, [homeNoticeList]);
  useEffect(() => {
    getList();
  }, []);
  return (
    <div className="home_page">
      {homeNoticeList.length > 0 && alertFlag ? (
        <div className="alertbox">
          <div className="content">
            <img src={require('@/assets/Frame.png')} alt="" className="icons" />
            <div className="text">
              {isMobile ? (
                <div className="swiper-container scrollY">
                  <div className="swiper-wrapper" style={{ color: '#fff' }}>
                    {homeNoticeList.map((v, i) => {
                      return (
                        <div
                          className={`swiper-slide swiper-slide${i + 1}`}
                          key={v.id}
                        >
                          <NavLink
                            to={`/noticeCenter/details/${v.id}`}
                            key={v.id}
                          >
                            {v.title}
                          </NavLink>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <Marquee
                  gradient={false}
                  speed={10}
                  pauseOnHover={true}
                  style={{ width: '100%' }}
                  className="scrollX"
                  play={homeNoticeList.length > 1 ? true : false}
                >
                  {homeNoticeList.map((v) => {
                    return (
                      <NavLink
                        to={`/noticeDetail/${v.id}`}
                        key={v.id}
                        className={homeNoticeList.length == 1 ? 'only_one' : ''}
                      >
                        {v.title}
                      </NavLink>
                    );
                  })}
                </Marquee>
              )}
            </div>
            <img
              src={require('@/assets/alert-close.png')}
              className="icons"
              onClick={(e) => {
                setAlertFlag(false);
              }}
            />
          </div>
        </div>
      ) : null}
      {/* app介绍 */}
      <div className="app_nav_box">
        <Row wrap={true} align="middle">
          <Col sm={24} md={13}>
            <h1>{intl.formatMessage({ id: 'HOME_APP_INTRODUCE_TITLE' })}</h1>
            <ul className="features -blue">
              {intl.messages.HOME_APP_INTRODUCE_TEXTS.map((v) => {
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
          {intl.messages.HOME_NFT_GRID_DOWN_TEXTS.map((v) => {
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
        <ComSwiper dataSource={intl.messages.COMSWIPER_SLIDE_TEXTS} />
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
              {intl.messages.HOME_APP_INTRODUCE_TEXTS.map((v) => {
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
