import ComNtfGrid from '@/components/ComNtfGrid';
import { useIntl } from 'umi';
import { Row, Col } from 'antd';
import {
  NTF_GRID_DATA,
  GRID_NUM,
  HOME_NFT_GRID_DOWN_TEXTS,
} from '@/utils/constants';
import styles from './index.m.less';
function NftGrid() {
  const intl = useIntl();
  return (
    <div className={styles.section_heading}>
      <h2 className={styles.section_heading__title}>
        {intl.formatMessage({ id: 'HOME_NFT_GRID_TITLE' })}
      </h2>
      <p className={styles.section_heading__text}>
        {intl.formatMessage({ id: 'HOME_NFT_GRID_SUBTITLE' })}
      </p>
      <div className={styles.com_nft_grid_box}>
        <ComNtfGrid data={NTF_GRID_DATA} gridNum={GRID_NUM} />
      </div>

      <Row
        gutter={48}
        justify="center"
        style={{ marginTop: '4rem' }}
        className={styles.bft_down_texts}
      >
        {HOME_NFT_GRID_DOWN_TEXTS.map((v) => {
          return (
            <Col
              sm={24}
              md={24}
              lg={7}
              style={{ textAlign: 'left', width: '100%' }}
              key={v.title}
            >
              <h3 className={styles.token_feature__title}>{v.title}</h3>
              <p className={styles.token_feature__text}>{v.text}</p>
            </Col>
          );
        })}
      </Row>
    </div>
  );
}

export default NftGrid;
