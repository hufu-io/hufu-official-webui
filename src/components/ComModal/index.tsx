import 'antd/dist/antd.css';
import styles from './index.m.less';
import { Modal, Button } from 'antd';

function ComModal(props: any) {
  const {
    children,
    visible,
    okText,
    cancelText,
    cancelDisabled = false,
    onOk,
    onCancel,
    okDisabled = false,
    title,
    loading,
    cancelBtnClassName = '',
    okBtnClassName = '',
    closeIcon,
    closable = true,
    maskClosable = false,
    ...res
  } = props;

  const footer: any = [];

  if (cancelText) {
    footer.push(
      <Button
        disabled={cancelDisabled}
        onClick={onCancel && onCancel.bind(null, 'button')}
        className={`${styles.button} ${styles.cancelButton} ${cancelBtnClassName}`}
        loading={loading}
        key="cancel"
      >
        {cancelText}
      </Button>,
    );
  }

  if (okText) {
    footer.push(
      <Button
        disabled={okDisabled}
        loading={loading}
        onClick={onOk}
        className={`${styles.button} ${okBtnClassName}`}
        type="primary"
        key="ok"
      >
        {okText}
      </Button>,
    );
  }

  return (
    <Modal
      {...res}
      centered={true}
      wrapClassName={styles.modal}
      visible={visible}
      footer={footer}
      title={null}
      closable={closable}
      onCancel={onCancel && onCancel.bind(null, 'mask')}
      getContainer={false}
      maskClosable={maskClosable}
    >
      {title ? <div className={styles.title}>{title}</div> : null}
      {children}
    </Modal>
  );
}

export default ComModal;
