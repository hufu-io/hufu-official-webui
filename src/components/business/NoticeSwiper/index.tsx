import { useEffect } from 'react';
import Marquee from 'react-fast-marquee';
// import { isMobile } from '@/utils/constants';
import { NavLink } from 'umi';
import Swiper from 'swiper/js/swiper.js';
import 'swiper/css/swiper.min.css';
import styles from './index.m.less';
import useUtils from '@/hooks/useUtils';
function NoticeSwiper(props: any) {
  const { isMobile } = useUtils();
  const { noticeList = [], handleClose } = props;
  const resetSwiper = (length: number) => {
    new Swiper(`.${styles.scrollY}`, {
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
    resetSwiper(noticeList.length);
  }, [isMobile]);

  return (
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
                {noticeList.map((v: any, i: any) => {
                  return (
                    <div
                      className={`swiper-slide swiper-slide${i + 1}`}
                      key={v.id}
                    >
                      <NavLink to={`/noticeCenter/details/${v.id}`} key={v.id}>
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
              play={noticeList.length > 1 ? true : false}
            >
              {noticeList.map((v: any) => {
                return (
                  <NavLink
                    to={`/noticeDetail/${v.id}`}
                    key={v.id}
                    className={noticeList.length == 1 ? styles.only_one : ''}
                  >
                    {v.title}
                  </NavLink>
                );
              })}
            </Marquee>
          )}
        </div>
        {handleClose ? (
          <img
            src={require('@/assets/alert-close.png')}
            className={styles.icons}
            onClick={(e) => {
              handleClose();
            }}
          />
        ) : null}
      </div>
    </div>
  );
}

export default NoticeSwiper;
