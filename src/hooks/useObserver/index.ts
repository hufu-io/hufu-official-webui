import { useEffect, useState } from 'react';
type Props = {
  onChange?: (args?: any) => void;
  target?: string;
};
const useObserver = (props?: Props) => {
  const { target = 'body', onChange } = props ?? {};

  const [isView, setIsView] = useState(false);
  const io = new IntersectionObserver((dom) => {
    const view = ![...dom][0]?.isIntersecting;
    onChange?.(view);
    setIsView(view);
  }, {});

  useEffect(() => {
    const dom = document.querySelector(target);
    dom && io.observe(dom);
    return () => {
      dom && io.unobserve(dom);
    };
  }, [document.querySelector(target)]);

  return {
    io,
    isView,
    setIsView,
  };
};
export default useObserver;
