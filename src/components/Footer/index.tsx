import { NavLink, withRouter } from 'umi';

import {
  INDEX_DOWN_LINK_LEFT,
  INDEX_DOWN_LINK_CENTER,
  INDEX_DOWN_LINK_RIGHT,
  INDEX_DOWN_LINK_ICONS,
} from '@/utils/constants';
import './index.less';

function Footer(props: any) {
  return (
    <div className="footerBox">
      <footer className="footer">
        <div className="footer-top">
          <div className="footer-txt sec-contain clearfix">
            <div className="p-us about-item fl">
              <div className="connect-title">Features</div>
              <ul>
                {INDEX_DOWN_LINK_LEFT.map((v) => {
                  return <li key={v}>{v}</li>;
                })}
              </ul>
            </div>

            <div className="c-us about-item fl">
              <div className="connect-title">Assets</div>
              <ul>
                {INDEX_DOWN_LINK_CENTER.map((v) => {
                  return <li key={v}>{v}</li>;
                })}
              </ul>
            </div>

            <div className="l-us about-item fl">
              <div className="connect-title">Earn</div>
              <ul>
                {INDEX_DOWN_LINK_RIGHT.map((v) => {
                  return <li key={v}>{v}</li>;
                })}
              </ul>
            </div>
            <div className="l-us about-item fl">
              <div className="connect-title">Company</div>
              <ul>
                <li>
                  <NavLink to="/we">About us</NavLink>
                </li>
                <li>
                  <NavLink to="/we">FAQ</NavLink>
                </li>
              </ul>
            </div>
            {/* 友链图标 首页隐藏 关于显示 */}
            <div
              className="of-me-us about-item fr"
              style={{
                display: props.location.pathname === '/home' ? 'none' : 'block',
              }}
            >
              <div className="connect-title">Official Media</div>
              <ul className="icon-list">
                {INDEX_DOWN_LINK_ICONS.map((v) => {
                  return (
                    <li key={v}>
                      <img src={require(`@/assets/${v}`)} />
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-txt sec-contain">
            <div className="clearfix">
              <div className="fl">Copyright © 2022 APLink.</div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default withRouter(Footer);
