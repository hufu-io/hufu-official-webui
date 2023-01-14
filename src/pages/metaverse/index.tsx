import styles from './index.m.less';
import { useState, useEffect } from 'react';
import { Row, Col } from 'antd';
import { useIntl, NavLink, connect, getLocale } from 'umi';
import ComAppLink from '@/components/ComAppLink';
import Swiper from 'swiper/js/swiper.js';
import 'swiper/css/swiper.min.css';
import Marquee from 'react-fast-marquee';
import { isMobile } from '@/utils/constants';

function Metaverse(props: any) {
  const { homeNoticeList } = props;
  const intl = useIntl();
  const [alertFlag, setAlertFlag] = useState(true);
  const getList = () => {
    props.dispatch({
      type: 'global/getHomeNoticeList',
      params: {
        lang: getLocale() == 'zh_CN' ? 1 : 2,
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
    <div className={styles.metaverseBox}>
      {homeNoticeList.length > 0 && alertFlag ? (
        <div className={styles.alertbox}>
          <div className={styles.content}>
            <img
              src={require('@/assets/Frame.png')}
              alt=""
              className={styles.icons}
            />
            <div className={styles.text}>
              {isMobile ? (
                <div className={`swiper-container ${styles.scrollY}`}>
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
                  className={styles.scrollX}
                  play={homeNoticeList.length > 1 ? true : false}
                >
                  {homeNoticeList.map((v) => {
                    return (
                      <NavLink
                        to={`/noticeDetail/${v.id}`}
                        key={v.id}
                        className={
                          homeNoticeList.length == 1 ? styles.only_one : ''
                        }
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
              className={styles.icons}
              onClick={(e) => {
                setAlertFlag(false);
              }}
            />
          </div>
        </div>
      ) : null}
      <div className={styles.app_nav_box}>
        <Row wrap={true} align="middle">
          <Col sm={24} md={13}>
            <h1>{intl.formatMessage({ id: 'HOME_APP_INTRODUCE_TITLE' })}</h1>
            <ul className={styles.features}>
              {intl.messages.HOME_APP_INTRODUCE_TEXTS.map((v) => {
                return (
                  <li className={styles.features__item} key={v}>
                    <Row gutter={10} justify="center">
                      <Col span={2}>
                        <img
                          src={require('@/assets/check_mark2.png')}
                          className={styles.features_icon}
                        />
                      </Col>
                      <Col xs={22} sm={15} md={22}>
                        <div className={styles.features__text}> {v}</div>
                      </Col>
                    </Row>
                  </li>
                );
              })}
            </ul>
            <ComAppLink />
            <NavLink to={'/home'}>123</NavLink>
          </Col>
          <Col sm={24} md={11} style={{ zIndex: '-1' }}>
            <img
              src={require('@/assets/metaverse_logo.png')}
              style={{ width: '100%' }}
            />
          </Col>
        </Row>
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
export default connect(mapStateToProps)(Metaverse);
