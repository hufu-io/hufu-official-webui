import 'antd/dist/antd.css';
import './index.less';
import { Modal, Button } from 'antd';
import { useIntl } from 'umi';
function ComModal(props: any) {
  const { flag, setFlag } = props;
  const intl = useIntl();
  return (
    <div className="modal_box">
      <Modal
        wrapClassName="news_modal"
        visible={flag}
        centered={true}
        closable={false}
        onOk={() => {
          setFlag(false);
        }}
        onCancel={() => {
          setFlag(false);
        }}
        footer={[
          <Button
            key="submit"
            type="primary"
            shape="round"
            style={{ width: '200px' }}
            onClick={() => {
              setFlag(false);
            }}
          >
            {intl.formatMessage({ id: 'MODAL_OK' })}
          </Button>,
        ]}
        bodyStyle={{ borderRadius: '15px' }}
      >
        <div className="activity-tip">
          <div className="activity-tip-title">
            {intl.formatMessage({ id: 'MODAL_TITLE' })}
          </div>
          <div className="activity-tip-content">
            {intl.messages.MODAL_TESTS.map((v) => {
              return <p key={v}>{v}</p>;
            })}
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default ComModal;
