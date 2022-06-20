import { useIntl, NavLink } from 'umi';
import Button from 'antd/es/button';
import './index.less';
function NotFind() {
  const intl = useIntl();

  return (
    <div className="not_find_box">
      <h1>404</h1>
      <p>{intl.formatMessage({ id: 'NOT_FIND_TEXT' })}</p>
      <Button type="primary">
        <NavLink to={'/home'}>
          {intl.formatMessage({ id: 'NOT_FIND_BTN_TEXT' })}
        </NavLink>
      </Button>
    </div>
  );
}

export default NotFind;
