import { Row, Col } from 'antd';
import { useIntl, NavLink } from 'umi';
import rightArrow from '@/assets/right-arrow.svg';
import { HOME_APP_INTRODUCE_TEXTS, downBtnMap } from '@/utils/constants';
import ComAppLink from '@/components/business/ComAppLink';
import styles from './index.m.less';
function AppNav() {
  const intl = useIntl();
  return (
    <div className={styles.app_nav_box}>
      <Row wrap={true} align="middle">
        <Col sm={24} md={13}>
          <h1>{intl.formatMessage({ id: 'HOME_APP_INTRODUCE_TITLE' })}</h1>
          <ul className="features -blue">
            {HOME_APP_INTRODUCE_TEXTS.map((v) => {
              return (
                <li className={styles.features__item} key={v}>
                  <Row gutter={10} justify="center">
                    <Col span={2}>
                      <img
                        src={require('@/assets/check_mark2.png')}
                        alt=""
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
          <ComAppLink btns={downBtnMap} />
          <div className={styles.go_normal}>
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
  );
}

export default AppNav;
