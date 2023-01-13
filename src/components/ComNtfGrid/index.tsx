import 'antd/dist/antd.css';
import styles from './index.m.less';
import { Row, Col } from 'antd';

function ComNtfGrid(props: any) {
  const { data, gridNum } = props;
  return (
    <div className={styles.grid_box}>
      {data.map((v: [], i: number) => {
        return (
          <Row justify="space-around" key={i}>
            {v.map((c: string) => {
              return (
                <Col
                  span={(24 / gridNum).toFixed(0)}
                  key={Math.random().toString(36).substr(-10)}
                >
                  {c === '' ? (
                    c
                  ) : (
                    <img
                      className={styles.icon}
                      src={require(`@/assets/${c}`)}
                    />
                  )}
                </Col>
              );
            })}
          </Row>
        );
      })}
    </div>
  );
}

export default ComNtfGrid;
