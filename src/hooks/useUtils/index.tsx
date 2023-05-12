import { useEffect, useState } from 'react';
import { getLocale } from 'umi';

const useUtils = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: 0,
    height: 0,
  });
  useEffect(() => {
    getResize();
    window.addEventListener('resize', getResize);
    return () => window.removeEventListener('resize', getResize);
  }, []);

  const getResize = () => {
    setWindowSize({
      width: window.innerWidth,
      height: window.innerHeight,
    });
    setIsMobile(document.body.clientWidth <= 768);
    return windowSize;
  };
  return {
    isMobile,
    language: getLocale(),
  };
};
export default useUtils;
