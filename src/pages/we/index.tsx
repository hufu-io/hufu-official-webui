import 'antd/dist/antd.css';
import './index.less';
import { Row, Col } from 'antd';
import { useIntl } from 'umi';
function We() {
  const intl = useIntl();
  return (
    <div className="abot_we_box">
      <div className="padding_box">
        <header>
          <Row>
            <Col sm={24} md={12}>
              <h1>{intl.messages.WE_ABOT_WE_TESTS.title}</h1>
              {intl.messages.WE_ABOT_WE_TESTS.textes.map((v) => {
                return <p key={v}>{v}</p>;
              })}
            </Col>
            <Col sm={24} md={12} style={{ textAlign: 'center' }}>
              <img src={require('@/assets/about.png')} alt="" />
            </Col>
          </Row>
        </header>
        <h1>{intl.formatMessage({ id: 'WE_QUESTION_TITLE' })}</h1>
        {intl.messages.WE_QUESTION_QUESTIONS.map((v) => {
          return (
            <div key={v.title}>
              <h2>{v.title}</h2>
              {v.texts.map((c) => {
                return <p key={c}>{c}</p>;
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default We;
