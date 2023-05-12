import { ReactComponent as Copy } from '@/assets/copy.svg';
import styles from './index.m.less';
import { message } from 'antd';
import { useIntl } from 'umi';
import { useState, useEffect } from 'react';
import copy from 'copy-to-clipboard';
import Item from './components/item';
import useUtils from '@/hooks/useUtils';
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
