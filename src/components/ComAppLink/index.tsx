import { ReactComponent as Android } from '@/assets/android.svg';
import { ReactComponent as Ios } from '@/assets/ios.svg';
import { ReactComponent as Copy } from '@/assets/copy.svg';

import 'antd/dist/antd.css';
import './index.less';
import { message } from 'antd';
import { useIntl } from 'umi';
import { useState, useEffect } from 'react';
import copy from 'copy-to-clipboard';

function ComAppLink() {
  //ios端标识
  const [flag, setflag] = useState(false);
  //安卓标识
  const [androidFlag, setAndroidFlag] = useState(false);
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
    navigator.userAgent.indexOf('iPhone') != -1 && setflag(true);
    navigator.userAgent.indexOf('Android') != -1 && setAndroidFlag(true);
  }, []);
  // ios下载提示msg
  // const openIosDownMsg = () => {
  //   message.info({
  //     content: intl.formatMessage({ id: 'COMAPPLINK_STAY' }),
  //     className: 'custom-class',
  //     style: {
  //       marginTop: '30vh',
  //     },
  //   });
  // };
  return (
    <div className="Com_app_link">
      <div className="appstore-btns">
        <a
          className="google-play-btn android-btn"
          target="_block"
          href="https://cdn.acsiwang.com/download/aplink_v1.2.41.apk"
          style={{ display: flag ? 'none' : '' }}
        >
          <div className="down-btn">
            <Android className="down-btn-icon" />
            <div className="down-btn-title">
              <span className="down-btn-one">Download APK</span>
              <span className="down-btn-two">
                Android
                <span style={{ fontSize: '10px' }}>
                  {intl.formatMessage({ id: 'COMAPPLINK_APP_DOWN_LINK_ONE' })}
                </span>
              </span>
            </div>
          </div>
        </a>
        <a
          className="google-play-btn android-btn"
          target="_block"
          href="https://cdn2.aplink.app/download/aplink_v1.2.41.apk"
          style={{ display: flag ? 'none' : '' }}
        >
          <div className="down-btn">
            <Android className="down-btn-icon" />
            <div className="down-btn-title">
              <span className="down-btn-one">Download APK</span>
              <span className="down-btn-two">
                Android
                <span style={{ fontSize: '10px' }}>
                  {intl.formatMessage({ id: 'COMAPPLINK_APP_DOWN_LINK_TWO' })}
                </span>
              </span>
            </div>
          </div>
        </a>
        <a
          className="google-play-btn android-btn"
          target="_block"
          href="https://cdn.aplink.app/download/aplink_v1.2.41.apk"
          style={{ display: flag ? 'none' : '' }}
        >
          <div className="down-btn">
            <Android className="down-btn-icon" />
            <div className="down-btn-title">
              <span className="down-btn-one">Download APK</span>
              <span className="down-btn-two">
                Android
                <span style={{ fontSize: '10px' }}>
                  {intl.formatMessage({ id: 'COMAPPLINK_APP_DOWN_LINK_THREE' })}
                </span>
              </span>
            </div>
          </div>
        </a>
        {/* <span
          className="app-store-btn ios-btn"
          style={{ cursor: 'pointer', display: androidFlag ? 'none' : '' }}
          onClick={openIosDownMsg}
        > */}
        <a
          className="app-store-btn ios-btn"
          target="_block"
          href="https://apps.apple.com/app/aplink/id1631775355"
          style={{ cursor: 'pointer', display: androidFlag ? 'none' : '' }}
        >
          <div className="down-btn">
            <Ios className="down-btn-icon" />
            <div className="down-btn-title">
              <span className="down-btn-one">Download</span>
              <span className="down-btn-two">App Store</span>
            </div>
          </div>
        </a>
        {/*  </span> */}
      </div>
      <div className="tip" style={{ display: flag ? 'none' : '' }}>
        <div>{intl.formatMessage({ id: 'COMAPPLINK_BTNS_TIP' })}</div>
        {/* 安卓端时的官网链接 */}
        {androidFlag && (
          <div className="son-tip">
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
