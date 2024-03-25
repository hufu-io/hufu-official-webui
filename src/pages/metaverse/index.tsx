import rightArrow from '@/assets/right-arrow.svg';
import ComAppLink from '@/components/business/ComAppLink';
import NoticeSwiper from '@/components/business/NoticeSwiper';
import { HOME_APP_INTRODUCE_TEXTS, metaverseBtnMap } from '@/utils/constants';
import { isZh } from '@/utils/fn';
import { Col, Row } from 'antd';
import { useEffect, useState } from 'react';
import { NavLink, connect, getLocale, useIntl } from 'umi';
import styles from './index.m.less';
function Metaverse(props: any) {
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
    <div className={styles.metaverseBox}>
      {homeNoticeList.length > 0 && alertFlag ? (
        <NoticeSwiper
          noticeList={homeNoticeList}
          handleClose={() => {
            setAlertFlag(false);
          }}
        />
      ) : null}
      <div className={styles.app_nav_box}>
        <Row wrap={true} align="middle">
          <Col sm={24} md={13}>
            <h1>{intl.formatMessage({ id: 'HOME_APP_INTRODUCE_TITLE' })}</h1>
            <ul className={styles.features}>
              {HOME_APP_INTRODUCE_TEXTS.map((v) => {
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
            <ComAppLink btns={metaverseBtnMap} isMeta={true} />
            <div className={styles.go_normal}>
              <NavLink to={'/home'}>
                {intl.formatMessage({ id: 'GO_NORMAL_DOWN' })}
              </NavLink>
              <img src={rightArrow} alt="" />
            </div>
          </Col>
          <Col sm={24} md={11} style={{ width: '100%' }}>
            <img
              src={require('@/assets/metaverse_logo.png')}
              className={styles.logo}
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
