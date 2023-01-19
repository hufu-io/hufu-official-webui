import ComDropdown from '@/components/ComDropdown';
import ChangeLangSvg from '@/assets/changeLang.svg';
import styles from './index.m.less';

function ChangeLang(props: any) {
  const { langs, languageChange, nowLang } = props;
  return (
    <ComDropdown
      items={langs}
      placement="bottom"
      className={styles.langsMenu}
      onClick={(item: any) => {
        languageChange(item);
      }}
      trigger={['hover']}
    >
      <p className={styles.lang_box}>
        <img src={ChangeLangSvg} alt="" />
        <span>{nowLang}</span>
      </p>
    </ComDropdown>
  );
}

export default ChangeLang;
