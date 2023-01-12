import React from 'react';
import { Dropdown } from 'antd';

function DropdownCom(props: any) {
  const {
    children,
    items = [],
    trigger = ['click'],
    placement = 'bottomRight',
    className,
    onClick,
  } = props;

  return (
    <Dropdown
      overlayClassName={className}
      getPopupContainer={(node) => node}
      trigger={trigger}
      placement={placement}
      destroyPopupOnHide={true}
      menu={{ items, onClick }}
    >
      {children}
    </Dropdown>
  );
}

export default React.memo(DropdownCom);
