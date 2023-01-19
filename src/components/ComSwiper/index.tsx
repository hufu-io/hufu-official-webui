import { useEffect } from 'react';
import Swiper from 'swiper/js/swiper.js'; // 引入js
import 'swiper/css/swiper.min.css'; // 引入样式

import './index.less';

function ComSwiper(props: any) {
  const { dataSource } = props;
  const resetSwiper = () => {
    new Swiper('.comSwiper', {
      loop: true,
      slidesPerView: 1,
      centeredSlides: true,
      spaceBetween: 30,
      // 页面缩放适配
      breakpoints: {
        768: {
          slidesPerView: 'auto',
        },
      },
      // 如果需要分页器
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },

      // 如果需要前进后退按钮
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
    });
  };
  useEffect(() => {
    resetSwiper();
  }, []);
  return (
    <div className="swiper-container comSwiper">
      <div className="swiper-wrapper" style={{ color: '#fff' }}>
        {dataSource.map((v: any, i: any) => {
          return (
            <div className={`swiper-slide swiper-slide${i + 1}`} key={v.img}>
              <div>
                <img src={require(`@/assets/${v.img}`)} />
              </div>
              <div className="slide_right_box">
                <h3>{v.title}</h3>
                {v.subtitle && <p>{v.subtitle}</p>}
                <p>{v.content}</p>
              </div>
            </div>
          );
        })}
      </div>
      <div className="swiper-pagination"></div>
      <div className="swiper-button-prev"></div>
      <div className="swiper-button-next"></div>
    </div>
  );
}

export default ComSwiper;
