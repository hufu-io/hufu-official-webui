import 'antd/dist/antd.css';
import { Row, Col } from 'antd';

function ComNtfGrid(props: any) {
  const { data, gridNum } = props;
  return (
    <div
      className="grid_box"
      style={{ margin: '2.5rem auto 0', maxWidth: '70vw', minWidth: '500px' }}
    >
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
                      style={{
                        width: '100%',
                        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.16)',
                        borderRadius: '100%',
                      }}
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
