import React from 'react';
import { Select } from 'antd';
import styles from './index.m.less';
export const { Option } = Select;

function ComSelect(props: any) {
  const {
    children,
    list,
    className,
    popupClassName = '',
    ...otherProps
  } = props;
  const classNames = [styles.select];
  if (className) {
    classNames.push(className);
  }

  return (
    <Select
      className={classNames.join(' ')}
      popupClassName={`${styles.popupClassName} ${popupClassName}`}
      {...otherProps}
    >
      {list
        ? list.map((item: any) => (
            <Option value={item.key} key={item.key}>
              <div className={styles.selectItem}>
                {item?.icon && (
                  <div className={styles.selectIcon}> {item?.icon}</div>
                )}
                {item?.label && (
                  <div className={styles.selectLabel}> {item?.label}</div>
                )}
              </div>
            </Option>
          ))
        : children}
    </Select>
  );
}

export default React.memo(ComSelect);
