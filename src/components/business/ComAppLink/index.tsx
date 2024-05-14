import ChromeSrc from '@/assets/chrome.svg';
import { ReactComponent as Copy } from '@/assets/copy.svg';
import useUtils from '@/hooks/useUtils';
import { message } from 'antd';
import copy from 'copy-to-clipboard';
import { useEffect, useState } from 'react';
import { useIntl } from 'umi';
import Item from './components/item';
import styles from './index.m.less';
const downLink =
  'https://chromewebstore.google.com/detail/armadillo/ahkbnfljhaifiikpkhnkeobchonbpjpb?hl=zh-CN&utm_source=ext_sidebar';

function ComAppLink(props: any) {
  const { btns, isMeta } = props;
  const [androidFlag, setAndroidFlag] = useState(false);
  const { isMobile } = useUtils();
  const intl = useIntl();
  //复制下载链接
  const copyLink = () => {
    copy(intl.formatMessage({ id: 'COMAPPLINK_COPY_LINK' }));
    message.success({
      content: intl.formatMessage({ id: 'COMAPPLINK_COPY_SUCCESS' }),
      className: 'custom-class',
      style: {
        marginTop: '30vh',
      },
    });
  };
  useEffect(() => {
    navigator.userAgent.indexOf('Android') != -1 && setAndroidFlag(true);
  }, []);
  return (
    <div className={styles.Com_app_link}>
      <div className={styles.appstore_btns}>
        {btns.map((v: any) => {
          return (
            <Item
              href={v.href}
              area={v.area}
              isAndroid={v.isAndroid}
              androidFlag={androidFlag}
              isMobile={isMobile}
              key={v.href}
              isMeta={isMeta}
            />
          );
        })}
        {!isMobile && (
          <a className={styles.chrome} href={downLink} target={'_blank'}>
            <img src={ChromeSrc} className={styles.chromeImage} />
            <div className={styles.content}>
              <div className={styles.title}>Downlonad</div>
              <div className={styles.des}>Chrome extension</div>
            </div>
          </a>
        )}
      </div>

      <div className={styles.tip} style={{ display: isMobile ? '' : 'none' }}>
        <div>{intl.formatMessage({ id: 'COMAPPLINK_BTNS_TIP' })}</div>
        {/* 官网链接 */}
        {isMobile && (
          <div className={styles.son_tip}>
            <div>{intl.formatMessage({ id: 'COMAPPLINK_COPY_TEXT' })}</div>
            <div>
              {intl.formatMessage({ id: 'COMAPPLINK_COPY_LINK' })}
              <Copy
                onClick={() => {
                  copyLink();
                }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ComAppLink;
